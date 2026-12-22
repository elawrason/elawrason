import Map "mo:core/Map";
import Types "../types/projects";
import Projects "../lib/projects";

mixin (projects : Map.Map<Text, Types.Project>) {
  /// Public: all projects in curated order.
  public query func listProjects() : async [Types.Project] {
    Projects.listProjects(projects);
  };

  /// Public: one project by slug, or null.
  public query func getProject(slug : Text) : async ?Types.Project {
    Projects.getProject(projects, slug);
  };
};
