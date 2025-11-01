import json
import sys
from pathlib import Path

class BaseNode:
    def __init__(self, data):
        self.data = data
    def run(self, context):
        raise NotImplementedError

class TextInputNode(BaseNode):
    def run(self, context):
        if self.data.get("prompt"):
            val = input(self.data["prompt"] + ": ")
        else: 
            val = input("Enter text: ")
        context[self.data.get("id", "text_input")] = val
        return val


class EchoNode(BaseNode):
    def run(self, context):
        val = self.data["text"]
        # resolve template
        val = val.replace("{{text_input.value}}", context.get("text_input", ""))
        print(val)
        return val

NODE_TYPES = {
    "input": TextInputNode,
    "echo": EchoNode
}


def run_flow(flow_path: Path):
    with open(flow_path) as f:
        flow = json.load(f)

    context = {}
    for node in flow["nodes"]:
        node_class = NODE_TYPES[node["type"]]
        instance = node_class(node["data"])
        instance.run(context)

if __name__ == "__main__":
    flow_name = sys.argv[2] if len(sys.argv) > 2 else None
    if not flow_name:
        print("Usage: fluxely run <flow_name>")
        sys.exit(1)

    path = Path(f"./flows/{flow_name}.json")
    run_flow(path)
