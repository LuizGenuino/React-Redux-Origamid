import React, { useContext } from "react";
import styles from "./PhotoContent.module.css";
import { Link } from "react-router-dom";
import PhotoComments from "./PhotoComments";
import PhotoDelete from "./PhotoDelete";
// import { UserContext } from "../../contexts/UserContext";
import Image from "../../helpers/Image";
import { useSelector } from "react-redux";

// const PhotoContent = ({ data, single }) => {
const PhotoContent = ({ single }) => {
  const { data } = useSelector((state) => state.photo);
  const { photo, comments } = data;

  //   const user = useContext(UserContext);
  const { user } = useSelector((state) => state);
  
  return (
    <div className={`${styles.photo} ${single ? styles.single : ""}`}>
      <div className={styles.img}>
        <Image src={photo.src} alt={photo.title} />
      </div>
      <div className={styles.details}>
        <div>
          <p className={styles.author}>
            {user.data && user.data.username === photo.author ? (
              <PhotoDelete id={photo.id} />
            ) : (
              <Link to={`/perfil/${photo.author}`}>@{photo.author}</Link>
            )}
            <span className={styles.view}>{photo.acessos}</span>
          </p>
          <h1 className="title">
            <Link to={`/foto/${photo.id}`}>{photo.title}</Link>
          </h1>
          <ul className={styles.attributes}>
            <li>{photo.peso} Kg</li>
            <li>{photo.idade} anos</li>
          </ul>
        </div>
      </div>
      <PhotoComments id={photo.id} comments={comments} single />
    </div>
  );
};

export default PhotoContent;
