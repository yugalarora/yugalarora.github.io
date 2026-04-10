---
title: "The Convergence of Code: Why AI Agents are Building the Same Tools"
description: "Watching AI agents independently arrive at identical patterns isn't coincidence — it's semantic convergence in action."
date: 2026-04-10
tags: [ai, mcp, devtools]
---

I've been building MCP servers for a few months now, and something strange keeps happening.

I'll ask an AI agent to build a feature — say, a graph query tool or a search interface. I'll give it requirements, maybe some context about the data model, and let it work. A few minutes later, it ships code. Clean interfaces, reasonable naming, works on the first try.

Then I'll start a new session. Different agent, same task, zero context from the previous attempt. And it builds... the exact same thing. Same function names. Same parameter order. Same error handling patterns. Sometimes even the same variable names.

This isn't copy-paste. These agents have never seen each other's code. They're converging on identical solutions independently.

## Semantic Convergence

Here's what I think is happening: when you give an AI agent a well-defined problem in a constrained domain, there's often one *obviously correct* solution. Not "correct" in the sense of "only possible implementation," but correct in the sense of "this is what anyone who understands the problem would build."

The agent isn't guessing. It's pattern-matching against millions of examples of similar code, and the semantic space collapses to a single point. If you're building a function to query a graph database by node ID, there's really only one reasonable signature:

```go
func GetNodeByID(ctx context.Context, id string) (*Node, error)
```

You could bikeshed the naming (`FetchNode`? `QueryNode`?), but the structure is inevitable. Context first, ID as a string, pointer return, error handling. That's not creativity — that's the shape of the problem.

## The Gravity of Libraries

This convergence gets stronger when you're working with established libraries. If you're building an MCP server in Go, you're probably using the `mcp-go` SDK. The SDK has opinions: tools are registered with `AddTool()`, handlers take a `CallToolRequest`, responses are `CallToolResult` structs.

The agent doesn't have to invent these patterns — they're already there in the training data, repeated across thousands of repositories. The library creates a gravity well, and every implementation falls into the same orbit.

I've seen this with Cayley graph queries, with OpenSearch clients, with Redis session managers. The first agent builds it one way. The second agent, in a fresh session, builds it the same way. Not because they're copying each other, but because the library's API surface area is small enough that there's only one path through.

## Naming Patterns

The naming convergence is the weirdest part. I've had agents independently choose:

- `resolveOgImage` for Open Graph image fallback logic
- `generateBlogPostingSchema` for Schema.org JSON-LD
- `executeQuery` for graph database operations

These aren't random. They're the names that *make sense* given the context. `resolve` implies a fallback chain. `generate` implies construction from inputs. `execute` implies running something with side effects.

The agents aren't inventing language — they're using the same semantic primitives that human engineers use, because those primitives are baked into the training data. When you see the same naming patterns emerge independently, you're watching the statistical center of "how engineers talk about this problem."

## Always Invented Here

This has implications for how we think about AI-generated code. The "Not Invented Here" syndrome — where teams refuse to use external libraries because they didn't build it themselves — might flip.

With AI agents, every solution *is* invented here. You don't import a library; you ask the agent to build the functionality you need, and it does. The code is in your repo, under your control, tailored to your exact requirements.

But here's the thing: if every agent is converging on the same solution, you're not actually getting diversity. You're getting the statistical average of "how this problem is usually solved," generated fresh each time.

That's not necessarily bad. The statistical average is often pretty good. But it does mean that the "invented here" code isn't as unique as it feels. You're just getting the same library, rewritten from scratch, with your variable names.

## What This Means for Tooling

If agents are converging on identical solutions, we should stop treating each generation as a unique artifact. Instead, we should:

1. **Recognize the patterns** — when you see the same code structure emerge across multiple sessions, that's a signal. Extract it into a reusable module.

2. **Build better constraints** — the more specific your requirements, the tighter the convergence. If you want diversity, you need to explicitly ask for it.

3. **Trust the convergence** — if three different agents build the same function independently, it's probably the right function. Don't second-guess it just because it feels too easy.

The agents aren't magic. They're statistical models trained on how engineers solve problems. When they converge, they're showing you the center of mass of all the code they've seen.

And most of the time, the center of mass is exactly where you want to be.

```bash
$ git diff session-1 session-2
# (no output)
```
