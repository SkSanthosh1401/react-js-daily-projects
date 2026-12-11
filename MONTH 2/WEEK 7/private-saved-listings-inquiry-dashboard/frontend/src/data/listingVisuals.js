import familyVilla from "../assets/listings/family-villa.jpg";
import modernCityApartment from "../assets/listings/modern-city-apartment.jpg";
import quietStudioHome from "../assets/listings/quiet-studio-home.jpg";

const listingVisuals = {
  1: modernCityApartment,
  2: quietStudioHome,
  3: familyVilla,
};

export function getListingVisual(listingId) {
  return listingVisuals[listingId] ?? modernCityApartment;
}
