import { useEffect, useState } from "react";
import "./App.css";
import { Card } from "./components/Card";
import { Header } from "./components/Header";
import { Loading } from "./components/Loading";
import { Login } from "./components/Login";
import { Modal } from "./components/Modal";
import { teachersList } from "./teachersInfo";

function App() {
  const [isVisible, setIsVisible] = useState(false);
  const [isVisible2, setIsVisible2] = useState(false);
  const [isEnable, setIsEnable] = useState(true);
  const [currentTeacher, setCurrentTeacher] = useState(null);
  const [sessionStatus, setSessionStatus] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const userSession = { name: "Admin", status: true };

  const startSession = (usuario) => {
    localStorage.setItem("userSession", JSON.stringify(usuario));
  };

  const getSessionStatus = () => {
    const userSession = localStorage.getItem("userSession");
    return userSession ? JSON.parse(userSession)?.status : false;
  };

  const closeSession = () => {
    localStorage.removeItem("userSession");
  };

  useEffect(() => {
    if (sessionStatus !== getSessionStatus()) setSessionStatus(!sessionStatus);
    console.log("Session status:", sessionStatus);
  }, [sessionStatus]);

  return (
    <div className="content">
      <Header
        sessionStatus={sessionStatus}
        onClick={() => {
          if (!sessionStatus) {
            setIsVisible2(true);
          } else {
            closeSession();
            setSessionStatus(!sessionStatus);
          }
        }}
      />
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
        sessionStatus={sessionStatus}
        setIsLoading={setIsLoading}
        onClose={() => {
          setIsVisible(false);
          setIsEnable(true);
        }}
      />
      <Login
        isVisible={isVisible2}
        onLogin={() => startSession(userSession)}
        onClose={() => {
          setSessionStatus(getSessionStatus());
          setIsVisible2(false);
        }}
      />
      {isLoading && <Loading />}
    </div>
  );
}

export default App;
