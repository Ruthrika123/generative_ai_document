from radon.complexity import cc_visit

def analyze_code(code: str):
    """Basic code analysis returning simple metrics."""
    complexity = cc_visit(code or '')
    cc_values = [c.complexity for c in complexity] if complexity else []
    avg_cc = sum(cc_values) / max(1, len(cc_values))
    return {
        "lines_of_code": len(code.splitlines()),
        "cyclomatic_complexity": avg_cc,
        "functions_analyzed": len(cc_values)
    }
