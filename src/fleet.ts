export class Fleet {
  agents: string[] = [];
  addAgent(name: string) { this.agents.push(name); console.log("Added", name); }
  launchAll() { console.log("Launching", this.agents.length, "agents"); }
}
