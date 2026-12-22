import List "mo:core/List";
import Map "mo:core/Map";
import Types "../types/projects";

module {
  /// Curated display order for the public gallery. The four built and
  /// in-progress projects lead, followed by the academic proposals toward
  /// the end.
  public let curatedOrder : [Text] = [
    "telfar-showroom",
    "nyc-coop-renovation",
    "glasshouse",
    "the-truce",
    "bronx-bank-health-centre",
    "staten-island-spa",
    "climate-core",
    "laras-shelves",
  ];

  /// Every project in curated order (built work first, academic proposals
  /// toward the end). Slugs with no matching project are skipped, so a
  /// partially seeded map still lists.
  public func listProjects(projects : Map.Map<Text, Types.Project>) : [Types.Project] {
    let ordered = List.empty<Types.Project>();
    for (slug in curatedOrder.values()) {
      switch (projects.get(slug)) {
        case (?found) { ordered.add(found) };
        case null {};
      };
    };
    ordered.toArray();
  };

  /// The project with the given slug, or null when none matches.
  public func getProject(projects : Map.Map<Text, Types.Project>, slug : Text) : ?Types.Project {
    projects.get(slug);
  };

  // ---- Seed content -------------------------------------------------------

  /// Build labelled image slots ("Photo 1", "Drawing 1", …) from captions.
  /// `assetUrl` stays null until a real file is supplied.
  func makeSlots(prefix : Text, captions : [?Text]) : [Types.ImageSlot] {
    let slots = List.empty<Types.ImageSlot>();
    var index = 0;
    for (caption in captions.values()) {
      index += 1;
      slots.add({
        name = prefix # " " # index.toText();
        caption = caption;
        assetUrl = null;
      });
    };
    slots.toArray();
  };

  func project(
    slug : Text,
    title : Text,
    shortDescription : Text,
    fullDescription : Text,
    location : Text,
    yearOrStatus : Text,
    category : Text,
    photoCaptions : [?Text],
    drawingCaptions : [?Text],
  ) : Types.Project {
    let photoSlots = makeSlots("Photo", photoCaptions);
    {
      id = slug;
      slug = slug;
      title = title;
      shortDescription = shortDescription;
      fullDescription = fullDescription;
      location = location;
      yearOrStatus = yearOrStatus;
      category = category;
      cardImage = photoSlots[0];
      photos = photoSlots;
      drawings = makeSlots("Drawing", drawingCaptions);
    };
  };

  /// Build the eight seeded projects keyed by slug.
  public func seedProjects() : Map.Map<Text, Types.Project> {
    let projects = Map.empty<Text, Types.Project>();

    projects.add(
      "climate-core",
      project(
        "climate-core",
        "Climate Core",
        "An academic research project designing modular, flood-proof housing for the Rockaways, built to stay dry and habitable through storm surge.",
        "An academic research project proposing modular, flood-proof housing for the Rockaways, a low-lying Queens peninsula exposed to storm surge. The scheme pairs a raised, resilient ground plane with prefabricated housing modules that can be assembled quickly and adapted over time. Living spaces sit above the flood line, while a robust, serviceable base absorbs water and shelters parking and storage. The research tests how repeatable modules and a flood-aware section can deliver dignified, climate-ready homes for a vulnerable waterfront community.",
        "Rockaways, Queens, NY",
        "Academic proposal",
        "Housing",
        [?"Raised ground plane", ?"Housing modules", ?"Flood-resilient base", ?"Waterfront edge"],
        [?"Module plan", ?"Flood section"],
      ),
    );

    projects.add(
      "bronx-bank-health-centre",
      project(
        "bronx-bank-health-centre",
        "Bronx Bank Health Centre",
        "An academic proposal adapting a Bronx art-deco bank into a community health centre, adding full-scale health programming behind the historic banking hall.",
        "This academic proposal reimagines a Bronx art-deco bank as a neighbourhood health centre. The grand banking hall is retained as a shared waiting and reception space, while new clinical and fitness programming is inserted into the surrounding structure. The scheme studies how a civic banking interior can be adapted to contemporary care, with a dedicated fitness floor explored in plan and rendering. The proposal argues for adaptive reuse as a route to accessible, dignified community health space.",
        "The Bronx, NY",
        "Academic proposal",
        "Adaptive reuse",
        [?"Banking hall", ?"Fitness floor", ?"Consultation rooms", ?"Circulation and stair"],
        [?"Fitness floor plan", ?"Fitness floor rendering"],
      ),
    );

    projects.add(
      "staten-island-spa",
      project(
        "staten-island-spa",
        "Staten Island Waterfront Spa",
        "An academic proposal for a waterfront spa whose water heating and other systems are powered by the waste processing centre below.",
        "An academic proposal for a waterfront spa on Staten Island, conceived as a symbiotic building above a municipal waste processing centre. The spa draws its water heating and other building systems from the waste heat and energy generated below, turning an infrastructural neighbour into a resource. Pools, bathing terraces and quiet rooms are arranged to face the water, with the mechanical relationship between the two programmes made legible in section. The project explores how leisure architecture can be powered by the infrastructure it sits on.",
        "Staten Island, NY",
        "Academic proposal",
        "Wellness",
        [?"Bathing terrace", ?"Pool hall", ?"Quiet rooms", ?"Waterfront edge"],
        [?"Site section", ?"Systems diagram"],
      ),
    );

    projects.add(
      "the-truce",
      project(
        "the-truce",
        "The Truce",
        "A lighthearted proposal for Winterstations 2027 that turns the winter beach into a snowball-fight arena.",
        "A playful proposal for Toronto's Winterstations 2027 competition. The pavilion reframes the frozen beach as a snowball-fight arena, with sculpted snow walls, sheltered throwing positions and a central field for winter play. The design is deliberately light and temporary, built from snow and simple timber framing that can be assembled and removed within the festival window. It celebrates the winter beach as a place for collective, joyful activity rather than passive viewing.",
        "Toronto, ON",
        "2027 proposal",
        "Pavilion",
        [?"Arena overview", ?"Sheltered throwing position", ?"Central field", ?"Beach approach"],
        [?"Arena plan", ?"Construction detail"],
      ),
    );

    projects.add(
      "telfar-showroom",
      project(
        "telfar-showroom",
        "Telfar Showroom",
        "Technical architecture team work on a New York showroom for Telfar, coordinating structure, services and finishes.",
        "Technical architecture team work on a showroom for Telfar in New York. Our role focused on the technical delivery of the interior, coordinating structure, services and finishes so the brand's spatial intent could be built cleanly. The work balanced a restrained, flexible display environment with the practical demands of a working showroom. It reflects the multi-scalar technical range of the practice, from concept coordination through to construction detail.",
        "New York, NY",
        "Completed",
        "Interiors",
        [?"Display environment", ?"Reception", ?"Fitting area", ?"Services coordination"],
        [?"Interior elevations", ?"Ceiling and services plan"],
      ),
    );

    projects.add(
      "nyc-coop-renovation",
      project(
        "nyc-coop-renovation",
        "NYC Co-op Renovation",
        "Architectural design and construction administration for a New York co-op kitchen and bathroom renovation, delivered with a small architecture firm for a couple.",
        "A kitchen and bathroom renovation in a New York co-op apartment, delivered with a small architecture firm for a couple. The work covered architectural design through construction administration, reworking two compact rooms to gain light, storage and a better flow between them. Careful detailing kept the intervention within the constraints of an existing co-op building while giving the owners a warmer, more functional home. It is a small, precise residential project that shows the practice's attention to domestic scale.",
        "New York, NY",
        "Completed 2024",
        "Interiors",
        [?"Kitchen", ?"Bathroom", ?"Storage detail", ?"Before and after"],
        [?"Kitchen and bathroom plan", ?"Millwork detail"],
      ),
    );

    projects.add(
      "glasshouse",
      project(
        "glasshouse",
        "Glasshouse",
        "A signage and wayfinding proposal for the event company at Glasshouse, a busy New York events venue.",
        "A signage and wayfinding proposal for the event company operating at Glasshouse, a busy events venue in New York. The system guides guests through the venue with a clear hierarchy of arrival, direction and room identification, tuned to the building's glassy, high-traffic interior. The proposal balances legibility at distance with a restrained graphic language that suits the venue's character. It extends the practice's work into environmental graphics and event-space navigation.",
        "New York, NY",
        "Proposal",
        "Signage",
        [?"Arrival signage", ?"Directional system", ?"Room identification", ?"Event-day installation"],
        [?"Wayfinding plan", ?"Signage typology sheet"],
      ),
    );

    projects.add(
      "laras-shelves",
      project(
        "laras-shelves",
        "Lara's Shelves",
        "Custom design and build of wood shoe, book and kitchen storage with a classic curved look inspired by Georgia O'Keeffe.",
        "A custom design-and-build commission for wood shoe, book and kitchen storage. The shelving takes a classic curved profile, its soft arcs inspired by the forms of Georgia O'Keeffe, and is made in solid timber to be lived with and worn in. Each run is tailored to its room, combining open display for books and shoes with closed kitchen storage. The project shows the practice's design-build approach at the scale of furniture and joinery.",
        "New York, NY",
        "Completed",
        "Interiors",
        [?"Shoe storage", ?"Book shelving", ?"Kitchen storage", ?"Curved profile detail"],
        [?"Shelving elevations", ?"Joinery detail"],
      ),
    );

    projects;
  };
};
