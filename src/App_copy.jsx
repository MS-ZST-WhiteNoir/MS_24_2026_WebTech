import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Header from './components/Header'
import Technology from './components/Technology'
import Footer from './components/Footer'
import Student from './components/Student'
import InfoBox from './components/InfoBox'
import Navigation from './components/Navigation'
import CourseCard from './components/CourseCard'
import StudentCard from './components/StudentCard'
import Book from './components/Book'

function App() {

  function showTechnology(name) {
    console.log("Wybrano: " + name);
  }

  function selectTechnology(name) {
    console.log("Wybrano: " + name);
  }
  function selectProduct(name) {
    console.log("Wybrano produkt: " + name);
  }
  function selectUser(name, role) {
    console.log("Użytkownik: " + name);
    console.log("Rola: " + role);
  }


  function showTechnology(name) {
    console.log("Wybrano: " + name);
  }
    const cardData= [
        {id: 1, title: "Karta 1", img: "/images/react.webp"},
        {id: 2, title: "Karta 2", img: "/images/react.webp"},
        {id: 3, title: "Karta 3", img: "/images/php.webp"}
    ]

const technologies2 = [
{ id: 1, name: "React", category: "Frontend", hours: 30, image: "react.webp" },
{ id: 2, name: "Node.js", category: "Backend", hours: 40, image: "nodejs.webp" },
{ id: 3, name: "MySQL", category: "Baza danych", hours: 20, image: "mysql.webp" },
{ id: 4, name: "Express", category: "Backend", hours: 25, image: "express.webp" },
{ id: 5, name: "MongoDB", category: "Baza danych", hours: 30, image: "mongodb.webp" },
{ id: 6, name: "Bootstrap", category: "Frontend", hours: 15, image: "bootstrap.webp" },
{ id: 7, name: "CSS", category: "Frontend", hours: 20, image: "css.webp" },
{ id: 8, name: "HTML", category: "Frontend", hours: 10, image: "html.webp" },
{ id: 9, name: "PHP", category: "Backend", hours: 35, image: "php.webp" }
];

  const numbers = [1, 2, 3, 4, 5];
  const auta = [
    {id: 1, brand: "Toyota", model: "Corolla"},
    {id: 2, brand: "Honda", model: "Civic"},
    {id: 3, brand: "Ford", model: "Focus"}
  ]
  const technologies1 = [
    {
      id: 1,
      name: "App.jsx",
      category: "frontend",
      hours: 30
    },
    {
      id: 2,
      name: "Node.js",
      category: "backend",
      hours: 20
    },
    {
      id: 3,
      name: "MySQL",
      category: "baza",
      hours: 40
    },
    {
      id: 4,
      name: "Express",
      category: "Backend",
      hours: 25
    },
    {
      id: 5,
      name: "MongoDB",
      category: "Baza danych",
      hours: 20
    }
  ]
  const students = [
  { id: 1, name: "Anna", className: "4P", age: 17, specialization: "Graphic" },
  { id: 2, name: "Jan", className: "4P", age: 18, specialization: "Design" },
  { id: 3, name: "Adam", className: "4P", age: 17, specialization: "Code" },
  { id: 4, name: "Marek", className: "4P", age: 19, specialization: "Design" }
  ];
  const books = [
{ id: 1, title: "Wiedźmin", author: "Andrzej Sapkowski" },
{ id: 2, title: "Hobbit", author: "J.R.R. Tolkien" },
{ id: 3, title: "Lalka", author: "Bolesław Prus" }
]
const technologies = [
    { id: 1, name: "React", kategoria: "Frontend", hours: 30, image: "react.webp" },
    { id: 2, name: "Node.js", kategoria: "Backend", hours: 40, image: "nodejs.webp" },
    { id: 3, name: "MySQL", kategoria: "Baza danych", hours: 20, image: "mysql.webp" },
    { id: 4, name: "Express", kategoria: "Backend", hours: 25, image: "express.webp" },
    { id: 5, name: "MongoDB", kategoria: "Baza danych", hours: 30, image: "mongodb.webp" },
    { id: 6, name: "Bootstrap", kategoria: "Frontend", hours: 15, image: "bootstrap.webp" },
    { id: 7, name: "CSS", kategoria: "Frontend", hours: 20, image: "css.webp" },
    { id: 8, name: "HTML", kategoria: "Frontend", hours: 10, image: "html.webp" },
    { id: 9, name: "PHP", kategoria: "Backend", hours: 35, image: "php.webp" }
  ];
  const [photos, setPhotos] = useState([
    { id: 10, alt: "Mak", downloads: 35, filename: "css.webp" },
    { id: 20, alt: "Bukiet", downloads: 43, filename: "express.webp" },
    { id: 30, alt: "Dalmatyńczyk", downloads: 2, filename: "html.webp" },
    { id: 45, alt: "Auto", downloads: 995, filename: "mysql.webp" }
  ]);

  function download(id) {
    setPhotos((previousPhotos) =>
      previousPhotos.map((photo) => {
        if (photo.id === id) {
          return { ...photo, downloads: photo.downloads + 1 };
        }
        return photo;
      })
    );
  }
  function reset(id) {
    setPhotos((previousPhotos) =>
      previousPhotos.map((photo) => {
        if (photo.id === id) {
          return { ...photo, downloads: photo.downloads = 0 };
        }
        return photo;
      })
    );
  }

  return (
    <>
    <div class="container">
        <div class="row g-5">
          <div class="col-3 border p-2">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Cumque ipsa omnis hic obcaecati architecto eos explicabo minus nulla! Minima, sunt?</div>
          <div class="col-3 border p-2">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi corrupti a illum eligendi debitis cumque aut et. Iusto, sunt amet.</div>
          <div class="col-6 border p-2">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nulla aspernatur obcaecati iusto temporibus maiores voluptatem, molestiae quam? Nihil, officiis atque?</div>
        </div>
        <div class="row g-5">
          <div class="col-5 border p-2">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Minus quos sit consequatur nam perferendis nulla obcaecati reprehenderit vel culpa voluptatum?
          </div>
          <div class="col-5 border p-2">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aspernatur accusamus dolorum officia perspiciatis quis enim odit debitis est maiores libero?
          </div>
          <div class="col-2 border p-2">Iure, temporibus molestiae.</div>
        </div>
        <div class="row g-5">
          <div class="col-9 border p-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam voluptatem nostrum non. Officia obcaecati quis debitis. A minus voluptatum facere!</div>
          <div class="col-3 border p-2">reprehenderit perspiciatis dolores accusamus similique. Explicabo?</div>
        </div>
        <div class="row g-5 fw-bold m-1">
          <div class="col-12 col-md-6 col-lg-4 border p-2 bg-light">kurs</div>
          <div class="col-12 col-md-6 col-lg-4 border p-2 bg-light">kurs</div>
          <div class="col-12 col-md-6 col-lg-4 border p-2 bg-light">kurs</div>
        </div>
      </div>
      <h1>Galeria</h1>
      {photos.map((photo) => (
        <div key={photo.id}>
          <h2>{photo.alt}</h2>
          <img src={`/images/${photo.filename}`} />
          <p>Pobrania: {photo.downloads}</p>
          <button className='btn btn-primary' onClick={() => download(photo.id)}>Pobierz</button>
          <button className='btn btn-secondary' onClick={() => reset(photo.id)}>Reset</button>
        </div>
      ))}

    <div className="technology-grid">
        {technologies.map((technology) => (
          <Technology
            key={technology.id}
            name={technology.name}
            category={technology.kategoria}
            hours={technology.hours}
            image={technology.image}
          />
        ))}
      </div>
    {technologies.map((tech ,index) => (
         <Technology key={index} tech={tech} />
      ))}
    <User
        name="Anna"
        role="Administrator"
        onFlow={selectUser}
      />
      <Produkt
        name="Laptop"
        price={3500}
        onSelect={selectProduct}
      />
      <Technology
        name="React"
        category="Frontend"
        hours={30}
        onFlow={selectTechnology}
      />
      <Technology
        name="MySQL"
        category="Baza"
        hours={20}
        onFlow={selectTechnology}
      />
      <Technology
        name="Java"
        category="Backend"
        hours={25}
        onFlow={selectTechnology}
      />
      <button onClick={() => showTechnology("React")}>
        Pokaż technologię
      </button>
        <h2>Technologie</h2>
        {technologies.map((technology) => (
          <Technology
            key={technology.id}
            name={technology.name}
            category={technology.category}
            hours={technology.hours}
          />
        ))}
      <h2>Students</h2>
      {students.map((student) => {
        return (
          <Student
            key={student.id}
            name={student.name}
            className={student.className}
            age={student.age}
            specialization={student.specialization}
          />
        )
        
      })}

      <h2>Książki</h2>
      {books.map((book) => (
        <Book
          key={book.id}
          title={book.title}
          author={book.author}
        />
      ))}
      <h2>Książki</h2>
      {books.map((book) => {
        return (
        <Book
          key={book.id}
          title={book.title}
          author={book.author}
        />
      )})}
    </>
  )
}

export default App