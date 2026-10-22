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

const technologies = [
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

  return (
    <>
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