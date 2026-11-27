const latitude = 52.29744872552037;
const longitude = -7.882665908965986;
const mapPin = `${latitude},${longitude}`;

export const business = {
  locality: "Ardfinnan",
  county: "Co. Tipperary",
  eircode: "E91 YX50",
  phone: "+353876096830",
  displayPhone: "087 609 6830",
  email: "mcodingireland@gmail.com",
  weekdayHours: {
    opens: "10:00",
    closes: "18:00",
  },
  latitude,
  longitude,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${mapPin}`,
  mapEmbedUrl: `https://maps.google.com/maps?q=${mapPin}&z=15&output=embed`,
  googleProfileUrl: "https://www.google.com/maps/search/?api=1&query=M%20Coding%20Ireland&query_place_id=ChIJk4D_PPAxQ0gRkTts_blCzeE",
  whatsappUrl: "https://wa.me/353876096830",
};
