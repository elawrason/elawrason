module {
  /// A single image slot (photo or drawing). `assetUrl` is empty until a real
  /// file is supplied; the frontend renders a labelled placeholder in that case.
  public type ImageSlot = {
    name : Text; // e.g. "Photo 1", "Drawing 1"
    caption : ?Text;
    assetUrl : ?Text; // null/empty until a real asset exists
  };

  /// A curated architecture / design-build project.
  public type Project = {
    id : Text; // stable id, e.g. "jiu-jitsu-gym"
    slug : Text; // URL-safe slug, e.g. "jiu-jitsu-gym"
    title : Text;
    shortDescription : Text; // one or two sentences for the gallery card
    fullDescription : Text; // several paragraphs for the detail page
    location : Text;
    yearOrStatus : Text; // e.g. "In progress", "2024"
    category : Text; // typology label, e.g. "Adaptive reuse"
    cardImage : ImageSlot; // representative image for the gallery card
    photos : [ImageSlot]; // ordered, 4-5 photo slots
    drawings : [ImageSlot]; // ordered, ~2 drawing slots
  };
};
