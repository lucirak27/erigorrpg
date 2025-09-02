export class NpcSheet extends ActorSheet {
  static get defaultOptions() {
    return mergeObject(super.defaultOptions, {
      classes: ["erigor-rpg", "sheet", "actor", "npc"],
      template: "systems/erigor-rpg/templates/npc.html",
      width: 600,
      height: 500
    });
  }

  getData() {
    const context = super.getData();
    // Sem cálculos automáticos — tudo será manual
    return context;
  }
}