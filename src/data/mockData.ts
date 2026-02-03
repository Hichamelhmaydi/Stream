import type { Video, Category } from '../types';

export const categories: Category[] = [
  { id: '1', name: 'Action' },
  { id: '2', name: 'Comédie' },
  { id: '3', name: 'Drame' },
  { id: '4', name: 'Science-Fiction' },
  { id: '5', name: 'Thriller' },
  { id: '6', name: 'Documentaire' },
  { id: '7', name: 'Horreur' },
];

export const videos: Video[] = [
  {
    id: '1',
    title: 'Inception',
    description: 'Un voleur qui s\'infiltre dans les rêves pour implanter des idées.',
    thumbnailUrl: 'https://picsum.photos/300/200?random=1',
    trailerUrl: 'https://www.youtube.com/embed/YoHD9XEInc0',
    duration: 148,
    releaseYear: 2010,
    type: 'FILM',
    category: 'Science-Fiction',
    rating: 8.8,
    director: 'Christopher Nolan',
    cast: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Ellen Page'],
    views: 15000000
  },
  {
    id: '2',
    title: 'Breaking Bad',
    description: 'Un professeur de chimie atteint d\'un cancer se lance dans la fabrication de méthamphétamine.',
    thumbnailUrl: 'https://picsum.photos/300/200?random=2',
    trailerUrl: 'https://www.youtube.com/embed/HhesaQXLuRY',
    duration: 49,
    releaseYear: 2008,
    type: 'SERIE',
    category: 'Drame',
    rating: 9.5,
    director: 'Vince Gilligan',
    cast: ['Bryan Cranston', 'Aaron Paul', 'Anna Gunn'],
    views: 9000000
  },
  {
    id: '3',
    title: 'The Social Dilemma',
    description: 'Documentaire sur les dangers des réseaux sociaux.',
    thumbnailUrl: 'https://picsum.photos/300/200?random=3',
    trailerUrl: 'https://www.youtube.com/embed/uaaC57tcci0',
    duration: 94,
    releaseYear: 2020,
    type: 'DOCUMENTAIRE',
    category: 'Documentaire',
    rating: 7.6,
    director: 'Jeff Orlowski',
    cast: ['Tristan Harris', 'Jeff Seibert', 'Bailey Richardson'],
    views: 5000000
  },
  {
    id: '4',
    title: 'John Wick',
    description: 'Un ancien tueur à gages se venge après le vol de sa voiture et la mort de son chien.',
    thumbnailUrl: 'https://picsum.photos/300/200?random=4',
    trailerUrl: 'https://www.youtube.com/embed/C0BMx-qxsP4',
    duration: 101,
    releaseYear: 2014,
    type: 'FILM',
    category: 'Action',
    rating: 7.4,
    director: 'Chad Stahelski',
    cast: ['Keanu Reeves', 'Michael Nyqvist', 'Alfie Allen'],
    views: 12000000
  },
  {
    id: '5',
    title: 'The Office',
    description: 'La vie quotidienne des employés d\'un bureau à Scranton, Pennsylvanie.',
    thumbnailUrl: 'https://picsum.photos/300/200?random=5',
    trailerUrl: 'https://www.youtube.com/embed/LHOtME2DL4g',
    duration: 22,
    releaseYear: 2005,
    type: 'SERIE',
    category: 'Comédie',
    rating: 8.9,
    director: 'Greg Daniels',
    cast: ['Steve Carell', 'John Krasinski', 'Jenna Fischer'],
    views: 11000000
  }
];