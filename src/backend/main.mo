import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import OQL "mo:caffeineai-oql";
import Entity "mo:caffeineai-oql/Entity";
import Expose "mo:caffeineai-oql/Expose";
import TextValue "mo:caffeineai-oql/TextValue";
import Map "mo:core/Map";
import Types "types/projects";
import ProjectsApi "mixins/projects-api";
import ApiDocMixin "mixins/api-doc";

actor {
  let accessControlState : AccessControl.AccessControlState;
  let projects : Map.Map<Text, Types.Project>;

  include MixinAuthorization(accessControlState, null);
  include ProjectsApi(projects);
  include ApiDocMixin();
  include Expose({
    entities = [
      OQL.Entity.manual<Types.Project>(
        "project",
        func () = projects.values(),
        "Project",
        "slug",
      )
        .sample({
          id = "";
          slug = "";
          title = "";
          shortDescription = "";
          fullDescription = "";
          location = "";
          yearOrStatus = "";
          category = "";
          cardImage = { name = ""; caption = ?""; assetUrl = ?"" };
          photos = [];
          drawings = [];
        })
        .payload("id", func p = p.id)
        .payload("slug", func p = p.slug)
        .payload("title", func p = p.title)
        .payload("shortDescription", func p = p.shortDescription)
        .payload("fullDescription", func p = p.fullDescription)
        .payload("location", func p = p.location)
        .payload("yearOrStatus", func p = p.yearOrStatus)
        .payload("category", func p = p.category)
        .payload("cardImageLabel", func p = p.cardImage.name)
        .payload("cardImageCaption", func p = p.cardImage.caption)
        .payload("cardImageAssetUrl", func p = p.cardImage.assetUrl)
        .payload("photos", func p = p.photos.map(func s = s.name).values().join(" | "))
        .payload("drawings", func p = p.drawings.map(func s = s.name).values().join(" | "))
        .public_()
        .build(),
    ];
  });
};
