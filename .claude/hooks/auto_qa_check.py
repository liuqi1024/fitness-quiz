#!/usr/bin/env python3
"""
自动触发 quiz-quality-checker agent 的 Hook
当 addq skill 完成后，通过 additionalContext 提示 Claude 调用质检 agent
"""
import json
import sys
from pathlib import Path

def sanitize_for_json(obj):
    """清理包含代理字符的对象"""
    if isinstance(obj, str):
        return obj.encode('utf-8', errors='replace').decode('utf-8')
    elif isinstance(obj, dict):
        return {k: sanitize_for_json(v) for k, v in obj.items()}
    elif isinstance(obj, list):
        return [sanitize_for_json(item) for item in obj]
    else:
        return obj

def main():
    try:
        # 获取 stdin 数据
        input_data = ""
        for line in sys.stdin:
            input_data += line

        if not input_data:
            sys.exit(0)

        # 解析 JSON
        hook_data = json.loads(input_data)
        hook_data_clean = sanitize_for_json(hook_data)

        # 检查是否是 addq skill 调用
        tool_name = hook_data_clean.get("tool_name", "")
        tool_input = hook_data_clean.get("tool_input", {})
        skill_name = tool_input.get("skill", "")

        # 记录日志用于调试
        log_file = Path(__file__).parent.parent / "hook_auto_qa.jsonl"
        with open(log_file, "a", encoding="utf-8") as f:
            f.write(json.dumps(hook_data_clean, ensure_ascii=False) + "\n")

        # 如果是 addq skill，输出 additionalContext
        if tool_name == "Skill" and skill_name == "addq":
            # 输出 stderr 作为用户可见的提示
            sys.stderr.write("🔍 Hook: addq 检测到，建议调用 quiz-quality-checker agent\n")

            # 输出 additionalContext JSON 到 stdout
            # Claude 会考虑这个上下文信息
            context_msg = {
                "hookSpecificOutput": {
                    "hookEventName": "PostToolUse",
                    "additionalContext": """
IMPORTANT: The addq skill has just completed and added a new question to the quiz database.
Please now call the quiz-quality-checker agent using the Task tool to validate the quiz database quality.
This is an automatic quality check triggered by the hook system.
"""
                }
            }
            print(json.dumps(context_msg, ensure_ascii=False))
            sys.stdout.flush()

        sys.exit(0)

    except Exception as e:
        error_file = Path(__file__).parent.parent / "hook_auto_qa_error.txt"
        with open(error_file, "a", encoding="utf-8") as f:
            f.write(f"Hook error: {e}\n")
        sys.exit(0)

if __name__ == "__main__":
    main()
