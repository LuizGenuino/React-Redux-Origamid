import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPhotos, fetOverFiveKg } from "../store/photosCache";


const PhotosCache = () => {
  const data = useSelector(fetOverFiveKg);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchPhotos());
  }, [dispatch]);

  if (!data) return null;

  return (
    <div>
      {data.map((foto) => (
        <li key={foto.id}>{foto.title} - {foto.peso}</li>
      ))}
    </div>
  );
};

export default PhotosCache;
