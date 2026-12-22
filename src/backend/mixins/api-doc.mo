mixin () {
  public query func getApiDoc() : async Text {
    "# Emily Lawrason — Backend API\n" #
    "\n" #
    "## Purpose\n" #
    "\n" #
    "This canister backs a public architecture and design-build selected work site. It\n" #
    "stores a curated set of eight projects and serves them to the gallery and project\n" #
    "detail pages. There is no owner-facing write API in this build: project management\n" #
    "and the enquiry contact form are deferred to a later request.\n" #
    "\n" #
    "## Authentication and authorization\n" #
    "\n" #
    "Every public method is **open and unauthenticated**. `listProjects`, `getProject`\n" #
    "and `getApiDoc` can be called by anyone, including anonymous callers, and require\n" #
    "no sign-in. The selected work is world-readable by design.\n" #
    "\n" #
    "The canister also includes the platform's Internet Identity authorization mixin\n" #
    "for access control. Those endpoints exist for the platform's access-control\n" #
    "infrastructure and are not needed to read the selected work; they do not gate any\n" #
    "of the reads below.\n" #
    "\n" #
    "### Identity derivation\n" #
    "\n" #
    "The app's frontend pins an Internet Identity derivation origin, published at\n" #
    "`/.well-known/ii-derivation-origin` when available. An agent that already holds\n" #
    "the user's Internet Identity authorization must derive the correct per-app\n" #
    "principal against that origin, for example:\n" #
    "\n" #
    "    icp identity link web <name> --app <host>\n" #
    "\n" #
    "A principal derived against a different origin is a different principal than the\n" #
    "one the frontend registered. Such a delegation acts with the user's full\n" #
    "authority in this app until it expires.\n" #
    "\n" #
    "## Data shapes\n" #
    "\n" #
    "### ImageSlot\n" #
    "\n" #
    "    type ImageSlot = {\n" #
    "      name : Text;       // e.g. \"Photo 1\", \"Drawing 1\"\n" #
    "      caption : ?Text;   // optional human caption\n" #
    "      assetUrl : ?Text;  // null until a real asset file is supplied\n" #
    "    };\n" #
    "\n" #
    "`assetUrl` is `null` for every seeded slot. The frontend renders a clearly\n" #
    "labelled placeholder until real project photos and drawings are supplied.\n" #
    "\n" #
    "### Project\n" #
    "\n" #
    "    type Project = {\n" #
    "      id : Text;               // stable id, e.g. \"climate-core\"\n" #
    "      slug : Text;             // URL-safe slug, e.g. \"climate-core\"\n" #
    "      title : Text;\n" #
    "      shortDescription : Text; // one or two sentences for the gallery card\n" #
    "      fullDescription : Text;  // several paragraphs for the detail page\n" #
    "      location : Text;\n" #
    "      yearOrStatus : Text;     // e.g. \"In progress\", \"2024\"\n" #
    "      category : Text;         // typology label, e.g. \"Adaptive reuse\"\n" #
    "      cardImage : ImageSlot;   // representative image for the gallery card\n" #
    "      photos : [ImageSlot];    // ordered, 4-5 photo slots\n" #
    "      drawings : [ImageSlot];  // ordered, ~2 drawing slots\n" #
    "    };\n" #
    "\n" #
    "## Methods\n" #
    "\n" #
    "### `listProjects() : async [Project]`\n" #
    "\n" #
    "Returns all eight projects in the curated display order. The four built and\n" #
    "in-progress projects come first — Telfar Showroom, NYC Co-op Renovation,\n" #
    "Glasshouse and The Truce — followed by the academic proposals toward the end:\n" #
    "Bronx Bank Health Centre, Staten Island Waterfront Spa and Climate Core, with\n" #
    "Lara's Shelves closing the list. The order is fixed by the backend, not by the\n" #
    "caller; do not re-sort the result if the curated order matters.\n" #
    "\n" #
    "### `getProject(slug : Text) : async ?Project`\n" #
    "\n" #
    "Returns the project with the given slug, or `null` when no project matches. Use\n" #
    "the `slug` field (not `id`) as the lookup key; the two are equal for every seeded\n" #
    "project.\n" #
    "\n" #
    "### `getApiDoc() : async Text`\n" #
    "\n" #
    "Returns this document.\n" #
    "\n" #
    "## Units and encoding\n" #
    "\n" #
    "- All fields are Candid `Text`; there are no numeric timestamps or units in this\n" #
    "  API.\n" #
    "- `?Text` fields are Candid `opt text`: `null` means absent.\n" #
    "- `[ImageSlot]` is a Candid `vec`; order is meaningful (photo 1, photo 2, ...).\n" #
    "\n" #
    "## Lifecycle, polling and retries\n" #
    "\n" #
    "- All three methods are `query` calls: read-only, fast, and safe to call\n" #
    "  repeatedly. There is no state transition to poll for and no completion\n" #
    "  condition.\n" #
    "- The methods are idempotent and have no side effects. Retrying a call is always\n" #
    "  safe and never duplicates data.\n" #
    "- The project data is seeded once by the canister's migration and does not change\n" #
    "  at runtime in this build.\n" #
    "\n" #
    "## Errors and gotchas\n" #
    "\n" #
    "- `getProject` never traps for an unknown slug; it returns `null`. Check for\n" #
    "  `null` rather than expecting an error.\n" #
    "- `assetUrl` is `null` for all seeded slots, so a client must handle the\n" #
    "  placeholder case.\n" #
    "- The curated order is authoritative; `listProjects` does not sort by title,\n" #
    "  date or category.\n" #
    "- The OQL `schema()` / `execute()` endpoints expose the `project` table as a\n" #
    "  public, world-readable entity for AI assistants."
  };
};
