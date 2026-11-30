param(
    [string]$RemoteName,
    [string]$BranchName
)

$ErrorActionPreference = 'Stop'

function Invoke-Git {
    param([string[]]$Arguments)

    $output = & git @Arguments 2>&1
    if ($LASTEXITCODE -ne 0) {
        throw "git $($Arguments -join ' ') failed: $($output -join [Environment]::NewLine)"
    }

    return ($output | Out-String).Trim()
}

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    throw 'Git was not found. Install Git or add it to PATH, then try again.'
}

$folder = (Get-Location).Path
$repositoryRoot = Invoke-Git -Arguments @('rev-parse', '--show-toplevel')

if (-not $BranchName) {
    $BranchName = Invoke-Git -Arguments @('symbolic-ref', '--quiet', '--short', 'HEAD')
    if (-not $BranchName) {
        throw 'HEAD is detached. Specify a branch with -BranchName.'
    }
}

if (-not $RemoteName) {
    $upstream = Invoke-Git -Arguments @(
        'rev-parse',
        '--abbrev-ref',
        '--symbolic-full-name',
        "$BranchName@{upstream}"
    )
    if (-not $upstream) {
        throw "Branch '$BranchName' has no upstream. Specify a remote with -RemoteName."
    }

    $RemoteName = $upstream.Split('/')[0]
    $upstreamBranch = $upstream.Substring($RemoteName.Length + 1)
    if ($upstreamBranch -ne $BranchName) {
        Write-Host "Note: '$BranchName' tracks remote branch '$upstreamBranch'."
    }
}

$remoteUrl = Invoke-Git -Arguments @('remote', 'get-url', $RemoteName)
$remoteRef = "refs/heads/$BranchName"
$remoteResult = Invoke-Git -Arguments @('ls-remote', '--heads', $RemoteName, $remoteRef)

Write-Host "Folder checked: $folder"
Write-Host "Git repository: $repositoryRoot"
Write-Host "Remote: $RemoteName ($remoteUrl)"
Write-Host "Branch checked: $BranchName"

if (-not $remoteResult) {
    Write-Host "Result: remote branch '$BranchName' was not found."
    exit 1
}

$remoteCommit = ($remoteResult -split '\s+')[0]
Write-Host "Result: remote branch exists at commit $remoteCommit."

$localCommit = Invoke-Git -Arguments @('rev-parse', '--verify', "refs/heads/$BranchName")
if ($localCommit) {
    if ($localCommit -eq $remoteCommit) {
        Write-Host 'Local branch tip matches the remote branch.'
    }
    else {
        Write-Host 'Local and remote branch tips differ; fetch before checking ahead/behind counts.'
    }
}
else {
    Write-Host "No local branch named '$BranchName' exists."
}
