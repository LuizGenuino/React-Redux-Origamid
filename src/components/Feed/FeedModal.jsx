import { useEffect } from "react";
import styles from "./FeedModal.module.css";
import Error from "../../helpers/Error";
import Loading from "../../helpers/Loading";
import PhotoContent from "../Photo/PhotoContent";
import { useDispatch, useSelector } from "react-redux";
import { closeModal } from "../../store/ui";

// const FeedModal = ({ photo, setModalPhoto }) => {
const FeedModal = () => {
  // const { data, loading, error, request } = useFetch()

  const { data, loading, error } = useSelector((state) => state.photo);
  const { modal } = useSelector((state) => state.ui);

  const dispatch = useDispatch()

  //   useEffect(() => {
  //     if (!photo.id) return;
  //     const { url, options } = PHOTO_GET(photo.id);
  //     request(url, options);
  //   }, [photo]);

  useEffect(() => {
    dispatch(closeModal())
  }, [dispatch])

  const handleOutsideClick = (e) => {
    // e.target ---> elemento especifico clicado dentro do elemento pai (que chama a função)
    // e.currentTarget ---> elemento pai (que chama a função)

    if (e.target === e.currentTarget) {
      // o clique foi no elemento pai (e não nos filhos)
      //   setModalPhoto(null);
      dispatch(closeModal())
    }
  };

  if (!modal) return null;

  return (
    <div className={styles.modal} onClick={handleOutsideClick}>
      {error && <Error error={error} />}
      {loading && <Loading />}
      {data && <PhotoContent />}
    </div>
  );
};

export default FeedModal;
