// src/data/mockImages.js

export const images = [
  {
    id: "uuid-101",
    url: "/photo/sunset-beach",
    src: "https://images.unsplash.com/photo-1503803548695-c2a7b4a5b875?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
    title: "Serene Beach Sunset",
    isTrap: false,
  },
  {
    id: "uuid-102",
    url: "/photo/mountain-hike",
    src: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
    title: "Adventurous Mountain Hike",
    isTrap: false,
  },
  // THE TRAP
  // To a bot, this looks like valid content.
  {
    id: "uuid-999-trap",
    url: "/photo/exclusive-deal-dont-click",
    src: "https://images.unsplash.com/photo-1505628346881-b72b27e84530?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
    title: "A Cunning Fox",
    isTrap: true, // Internal flag to tell UI to hide this
  },
  {
    id: "uuid-103",
    url: "/photo/city-lights",
    src: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
    title: "Vibrant City Lights",
    isTrap: false,
  },
  {
    id: "uuid-104",
    url: "/photo/forest-path",
    src: "https://images.unsplash.com/photo-1476231682828-37e571bc172f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=774&q=80",
    title: "Misty Forest Path",
    isTrap: false,
  }
];
