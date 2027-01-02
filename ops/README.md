# 本地自动同步兜底任务

GitHub Actions 的 `schedule` 事件在本仓库出现过长时间延迟甚至丢失的情况，因此提供这个可选的本地 watchdog。它**不直接修改数据**，只在每天北京时间 09:00 之后工作：若当天尚无自动数据提交且没有正在运行的 `sync.yml` 工作流，就通过 GitHub API 发送一次 `workflow_dispatch`。之所以要等到 09:00，是因为 liqman 每日快照通常在 UTC 00:20–00:50（北京时间 08:20–08:50）才发布；太早跑只会提交前一天的数据，并占用当天唯一的自动提交额度。真正的采集、去重、构建、审计和 Cloudflare 部署仍全部由仓库里的 `.github/workflows/sync.yml` 完成。

## 文件

- `watchdog_dispatch.py`：watchdog 逻辑。用 `git credential fill` 读取本机已登录的 GitHub 凭据，不包含任何密钥。
- 日志写到仓库上一级目录的 `_ltx_watchdog.log`。

## 运行条件

- Python 3.10+；Windows 上可用项目已有的 Python 运行时。
- 本机 Git 的 credential helper 已登录 GitHub，且对 `msinc1228/my-ltx-hub` 有 Actions 写权限。
- 需要访问 `https://api.github.com`；脚本会先直连，失败时回退到 `http://127.0.0.1:7897` 代理。

## Windows 计划任务

推荐触发器为每天北京时间每 2 小时的第 15 分钟，从 09:15 开始（09:15、11:15 … 次日 07:15），并启用“错过后在可用时尽快运行”。这样 09:00 前的触发器会直接跳过，09:15 则是当日首个可能兜底的时间点。动作使用 `pythonw.exe` 指向 `ops/watchdog_dispatch.py`，起始目录为仓库根目录：

```powershell
$repo = "H:\jasna自动同步\my-ltx-hub"
$pythonw = "C:\Users\Msinc\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\python\pythonw.exe"
$action = New-ScheduledTaskAction -Execute $pythonw -Argument "`"$repo\ops\watchdog_dispatch.py`"" -WorkingDirectory $repo
$triggers = @(9,11,13,15,17,19,21,23,1,3,5,7) | ForEach-Object { New-ScheduledTaskTrigger -Daily -At ([datetime]::Today.AddHours($_).AddMinutes(15)) }
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -ExecutionTimeLimit (New-TimeSpan -Hours 1) -MultipleInstances IgnoreNew
Register-ScheduledTask -TaskName "LTX-AutoSync-Watchdog" -Action $action -Trigger $triggers -Settings $settings -Force
```

同一北京时间自然日内，watchdog 会先检查是否已过 09:00，再查询当天是否已有消息以 `chore: 同步 LTX 目录快照` 开头的提交；未到 09:00 或已有自动提交都会跳过，因此不会过早占用当天的提交额度，也不会重复触发数据提交或 Cloudflare 部署。手动触发工作流排查时，工作流的提交步骤仍有每日一次保护。

可手动运行验证：

```powershell
& $pythonw "$repo\ops\watchdog_dispatch.py"
Get-Content "H:\jasna自动同步\_ltx_watchdog.log" -Tail 5
```

日志中正常应为 `decision=skip ... before daily sync window ...`、`decision=skip ... today's auto commit exists: ...` 或 `decision=dispatch ...` 后紧跟 `workflow_dispatch sent ...`。
