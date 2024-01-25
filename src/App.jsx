import { useState } from "react";
import "./App.css";
import { Card } from "./components/Card";
import { Header } from "./components/Header";
import { Modal } from "./components/Modal";

function App() {
  const [isVisible, setIsVisible] = useState(false);
  const [isEnable, setIsEnable] = useState(true);
  const [currentTeacher, setCurrentTeacher] = useState(null);
  const teachersList = [
    {
      name: "Adriana Maria Vanegas Lopez",
      imgPath: "Adriana_Marýa_Vanegas_Lýpez.png",
      backgroundColor: "#91eda5",
      files: [{ path: "Adriana Vanegas.mp4", name: "undef", type: "video" }],
    },
    {
      name: "Carlos Eugenio Moncada Lopera",
      imgPath: "Carlos_Eugenio_Moncada_Lopera-removebg-preview (1).png",
      backgroundColor: "#D98A41",
    },
    {
      name: "Carlos Mario Gil",
      imgPath: "Carlos_Mario_Gil-removebg-preview.png",
      backgroundColor: "#D1C2A3",
      icon: true,
    },
    {
      name: "Daniel Durán Paez",
      imgPath: "Daniel_Durán_Paez-removebg-preview.png",
      backgroundColor: "#E080CA", //#B3E3A8
    },
    {
      name: "Diego Alexander Saldarriaga Agudelo",
      imgPath: "Diego_Alexander_Saldarriaga_Agudelo-removebg-preview.png",
      backgroundColor: "#E04C4C",
    },
    {
      name: "Jaime Ramos Mosquera",
      imgPath: "Jaime_Ramos_Mosquera-removebg-preview.png",
      backgroundColor: "#91CFC2", //#F7C1AD
    },
    {
      name: "Jorge William Cardona",
      imgPath: "Jorge_William_Cardona-removebg-preview.png",
      backgroundColor: "#B5AAA3",
      icon: true,
      files: [
        { path: "Jorge William Cardona.png", name: "undef", type: "image" },
      ],
    },
    {
      name: "Jovanny Olaya Diaz",
      imgPath: "Jovanny_Olaya_Diaz-removebg-preview.png",
      backgroundColor: "#568999",
    },
    {
      name: "Juan Carlos Sanchez Escobar",
      imgPath: "Juan_Carlos_Sanchez_Escobar-removebg-preview.png",
      backgroundColor: "#B5AAA3",
      icon: true,
      files: [
        { path: "Juan Carlos Sanchez.png", name: "undef", type: "image" },
      ],
    },
    {
      name: "Lila Rosa España",
      imgPath: "Lila_Rosa_España-removebg-preview.png",
      backgroundColor: "#FFE2D1",
    },
    {
      name: "Liliana María Mejía Guarín",
      imgPath: "Liliana_María_Mejía_Guarín-removebg-preview.png",
      backgroundColor: "#B7D97E",
      files: [{ path: "Liliana Mejía.mp4", name: "undef", type: "video" }],
    },
    {
      name: "Liliana Martinez Ruíz",
      imgPath: "Liliana_Martinez_Ruíz-removebg-preview.png",
      backgroundColor: "#D9A9BC",
    },
    {
      name: "Lina Marcela Marín",
      imgPath: "Lina_Marcela_Marín-removebg-preview.png",
      backgroundColor: "#BF0036",
      icon: true,
    },
    {
      name: "Luis Elías Duarte Vásquez",
      imgPath: "Luis_Elías_Duarte_Vásquez-removebg-preview.png",
      backgroundColor: "#C9D2D4",
      files: [
        { path: "Video Institucional.mp4", name: "undef", type: "video" },
      ],
    },
    {
      name: "Luz Diana Zapata Preciado",
      imgPath: "Luz_Diana_Zapata_Preciado-removebg-preview.png",
      backgroundColor: "#97DBD7",
    },
    {
      name: "Marbila Isabel Flórez Álvarez",
      imgPath: "Marbila_Isabel_Flórez_Álvarez-removebg-preview.png",
      backgroundColor: "#9BF2A1",
      files: [{ path: "Marbila Flórez.mp4", name: "undef", type: "video" }],
    },
    {
      name: "María Elena Carmona Osorio",
      imgPath: "María_Elena_Carmona_Osorio-removebg-preview.png",
      backgroundColor: "#E08079",
      files: [
        { path: "María Elena Carmona.mp4", name: "undef", type: "video" },
      ],
    },
    {
      name: "María Emilsen Giraldo Pineda",
      imgPath: "Maria_Emilsen_Giraldo_Pineda-removebg-preview.png",
      backgroundColor: "#B0D4CC",
    },
    {
      name: "María Vaneza Aguirre Salinas",
      imgPath: "María_Vaneza_Aguirre_Salinas-removebg-preview.png",
      backgroundColor: "#D98A41",
    },
    {
      name: "María Victoria Gómez Bustamante",
      imgPath: "María_Victoria_Gómez_Bustamante-removebg-preview.png",
      backgroundColor: "#E34F14",
      icon: true,
    },
    {
      name: "Sandra Isabel Alzate Isaza",
      imgPath: "Sandra_Isabel_Alzate_Isaza-removebg-preview.png",
      backgroundColor: "#c5e5b6",
    },
    {
      name: "Jhon Jairo Ortiz",
      backgroundColor: "#afafaf",
      files: [
        { path: "Jhon Jairo Ortiz pt1.png", name: "undef", type: "image" },
        { path: "Jhon Jairo Ortiz pt2.png", name: "undef", type: "image" },
      ],
      icon: true,
    },
    {
      name: "Lisaray Gutiérrez",
      backgroundColor: "#afafaf",
      files: [
        { path: "Lisaray Gutiérrez.mp4", name: "undef", type: "video" },
      ],
      icon: true,
    },
  ];

  return (
    <div className="content">
      <Header />
      <div className="App" style={isVisible ? { overflow: "clip" } : {}}>
        {teachersList
          .sort((teacherInfo, teacherInfo2) =>
            !!teacherInfo.icon || !teacherInfo2.icon
              ? !teacherInfo.icon || !!teacherInfo2.icon
                ? 0
                : 1
              : -1
          )
          .map((teacherData, index) => (
            <Card
              image={
                teacherData?.imgPath &&
                `/teachers-photos/${teacherData.imgPath}`
              }
              isIcon={!!teacherData.icon}
              backgroundColor={`${teacherData.backgroundColor}99`}
              name={teacherData.name}
              teacherInfo={teacherData}
              key={index}
              enable={isEnable}
              onClick={() => {
                setIsVisible(true);
                setIsEnable(false);
                setCurrentTeacher(teacherData);
              }}
            />
          ))}
      </div>
      <Modal
        isVisible={isVisible}
        teacherData={currentTeacher}
        onClose={() => {
          setIsVisible(false);
          setIsEnable(true);
        }}
      />
    </div>
  );
}

export default App;
