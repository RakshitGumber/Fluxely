import typer
from pathlib import Path
from .models import run_flow

app = typer.Typer()


@app.command()
def run(flow_name: str):
    path = Path(f"./flows/{flow_name}.json")
    run_flow(path)


if __name__ == "__main__":
    app()
