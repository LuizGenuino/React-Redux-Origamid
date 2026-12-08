import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPhotos } from "../store/photosCache";

const PhotosCache = () => {
  const { data } = useSelector((state) => state.photosCache);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchPhotos());
  }, [dispatch]);

  if (!data) return null;

  return (
    <div>
      {data.map((foto) => (
        <li key={foto.id}>{foto.title}</li>
      ))}
    </div>
  );
};

export default PhotosCache;
