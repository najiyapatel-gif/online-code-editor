import sys
import builtins
import runpy
original_input = builtins.input
def custom_input(prompt=""):
    try:
        val = original_input(prompt)
        print(val)
        return val
    except EOFError:
        return ""
builtins.input = custom_input
sys.argv = [sys.argv[1]]
runpy.run_path(sys.argv[0], run_name="__main__")
