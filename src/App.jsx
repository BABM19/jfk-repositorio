import { useEffect, useState } from "react";
import "./App.css";
import { Card } from "./components/Card";
import { Header } from "./components/Header";
import { Modal } from "./components/Modal";
import { teachersList } from "./teachersInfo";

function App() {
  const [isVisible, setIsVisible] = useState(false);
  const [isEnable, setIsEnable] = useState(true);
  const [currentTeacher, setCurrentTeacher] = useState(null);

  const API_URL = "http://localhost/repo";
  const API_RESOURCE = (resource, folder) =>
    `${API_URL}/getResource.php?resourceName=${resource}&folderName=${folder}`;
  const API_LIST = `${API_URL}/getList.php?folder=`;
  const [resourceSrc, setResourceSrc] = useState(null);

  const getImage = (data) => {
    const imgUrl = API_RESOURCE(
      encodeURIComponent(data.resource),
      encodeURIComponent(data.folder)
    );

    fetch(imgUrl)
      .then((resp) => {
        if (!resp.ok) {
          throw new Error(`HTTP error! Status: ${resp.status}`);
        }
        return resp.blob();
      })
      .then((blob) => {
        const imageObjectURL = URL.createObjectURL(blob);
        setResourceSrc(imageObjectURL);
      })
      .catch((error) => {
        console.log("Error fetching image:", error);
      });
  };

  const getList = (folderName) => {
    const apiUrl = `${API_LIST}/${folderName}`;

    fetch(apiUrl)
      .then((response) => response.json())
      .then((data) => {
        console.log("List of files:", Object.values(data));
        const dataList = Object.values(data);
        if (dataList.length !== 0)
          getImage({
            resource: dataList[1],
            folder: folderName,
          });
      })
      .catch((error) =>
        console.error("Error fetching the list of files:", error)
      );
  };

  useEffect(() => getList("jhon_jairo_ortiz"), []);

  return (
    <div className="content">
      <Header
        onClick={() => {
          console.log("clicked");
        }}
      />
      {/* <div>{resourceSrc && <img src={resourceSrc} />}</div> */}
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
