import React, { useEffect, useState } from "react";
import FeedModal from "./FeedModal";
import FeedPhotos from "./FeedPhotos";
import { useDispatch, useSelector } from "react-redux";
import { loadNewPhotos, resetFeedState } from "../../store/feed";
import Loading from "../../helpers/Loading";
import Error from "../../helpers/Error";

const Feed = ({ user }) => {
  const [modalPhoto, setModalPhoto] = useState(null);
  // const [pages, setPages] = useState([1])
  // const [infinite, setInfinite] = useState(true)

  const { infinite, loading, list, error } = useSelector(state => state.feed);

  console.log(infinite)

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(resetFeedState());
    dispatch(loadNewPhotos({ user, total: 6 }));
  }, [dispatch, user]);

  useEffect(() => {
    let wait = false;
    function InfiniteScroll() {
      if (infinite) {
        const scroll = window.scrollY;
        const height = document.body.offsetHeight - window.innerHeight;

        if (scroll > height * 0.8 && !wait) {
          //   setPages((pages) => [...pages, pages.length + 1]);
          dispatch(loadNewPhotos({ user, total: 6 }));
          wait = true;
          setTimeout(() => {
            wait = false;
          }, 500);
        }
      }
    }

    window.addEventListener("wheel", InfiniteScroll); // ação de rodar o Scroll do mauser (independente se tiver scroll na pagina)
    window.addEventListener("scroll", InfiniteScroll); // ação de realizar o scroll na pagina
    return () => {
      window.removeEventListener("wheel", InfiniteScroll);
      window.removeEventListener("scroll", InfiniteScroll);
    };
  }, [infinite, dispatch, user]);

  return (
    <div>
      {modalPhoto && (
        <FeedModal photo={modalPhoto} setModalPhoto={setModalPhoto} />
      )}

      {loading && <Loading />}

      {error && <Error error={error} />}

      {list.length > 0 && <FeedPhotos setModalPhoto={setModalPhoto} />}

      {!infinite && !user && (
        <p
          style={{
            textAlign: "center",
            padding: "2rem 0 4rem 0",
            color: "#888",
          }}
        >
          Não existem mais Postagens
        </p>
      )}
    </div>
  );
};

export default Feed;
