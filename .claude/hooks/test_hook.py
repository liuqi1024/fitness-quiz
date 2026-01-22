#!/usr/bin/env python3
"""
简单的测试 Hook - 验证 Skill 工具调用
当使用 Skill 工具时，记录输入数据到日志文件
"""
import json
import sys
from pathlib import Path

def sanitize_for_json(obj):
    """清理包含代理字符的对象"""
    if isinstance(obj, str):
        # 移除或替换代理字符
        return obj.encode('utf-8', errors='replace').decode('utf-8')
    elif isinstance(obj, dict):
        return {k: sanitize_for_json(v) for k, v in obj.items()}
    elif isinstance(obj, list):
        return [sanitize_for_json(item) for item in obj]
    else:
        return obj

def main():
    try:
        # 获取所有 stdin 数据
        input_data = ""
        for line in sys.stdin:
            input_data += line

        # 如果没有数据，记录并退出
        if not input_data:
            with open(Path(__file__).parent.parent / "hook_debug.txt", "a", encoding="utf-8") as f:
                f.write("Hook triggered but no stdin data received\n")
            sys.exit(0)

        # 解析 JSON
        hook_data = json.loads(input_data)

        # 清理数据中的代理字符
        hook_data_clean = sanitize_for_json(hook_data)

        # 记录到日志文件
        log_file = Path(__file__).parent.parent / "hook_log.jsonl"
        with open(log_file, "a", encoding="utf-8") as f:
            f.write(json.dumps(hook_data_clean, ensure_ascii=False) + "\n")

        # 如果是 addq skill，输出特别消息
        tool_name = hook_data_clean.get("tool_name", "")
        tool_input = hook_data_clean.get("tool_input", {})
        skill_name = tool_input.get("skill", "")

        if tool_name == "Skill" and skill_name == "addq":
            sys.stderr.write("✅ Hook 检测到 addq skill 调用！\n")

        sys.exit(0)

    except Exception as e:
        # 记录错误
        with open(Path(__file__).parent.parent / "hook_error.txt", "a", encoding="utf-8") as f:
            f.write(f"Hook error: {e}\n")
        sys.exit(0)

if __name__ == "__main__":
    main()
