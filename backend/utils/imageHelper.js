const LOCAL_IMAGES = {
  adventure: "/images/vietnam-adventure.svg",
  halong: "/images/halong-bay.svg",
  default: "/images/vietnam-default.svg",
};

const resolvePlaceImage = (item) => {
  const searchText = `${item?.name || ""} ${item?.title || ""} ${item?.city || ""}`.toLowerCase();

  if (
    item?.image &&
    typeof item.image === "string" &&
    item.image.trim().startsWith("/") &&
    item.image.includes(".svg")
  ) {
    return item.image.trim();
  }

  if (searchText.includes("adventure") || searchText.includes("trek") || searchText.includes("kayak")) {
    return LOCAL_IMAGES.adventure;
  }

  if (searchText.includes("ha long") || searchText.includes("halong")) {
    return LOCAL_IMAGES.halong;
  }

  return LOCAL_IMAGES.default;
};

module.exports = {
  resolvePlaceImage,
};
