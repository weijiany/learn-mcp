# Lean MCP

目前对于 MCP 的理解：

1. 基于现代 AI 的能力，可以分析用户输入，以便于决定调用哪个 MCP tool，同时可以提取用户输入中的关键词以便于调用 MCP tool
2. MCP 是用来在 AI agent 与第三方 AIP 之间的东西，主要作用是：AI 基于用户输入然后选择运行那些 MCP tool 调用不同的 API
3. MCP 可以帮助我们简化很多事情，例如：我想总结当前 Kubernetes 集群中的 Pod 状态，自己需要写脚本，使用 MCP 可以直接问问题

---

测试 [node ai](https://www.npmjs.com/package/ai) tool 的能力，给我的感觉 MCP 就是基于 tool 搭建起来的，只是外面套了一个壳子，让 agent 自己选择调用哪个 MCP tool，但是实际上还是 AI 层面的 tool 
