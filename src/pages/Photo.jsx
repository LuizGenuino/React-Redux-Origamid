import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import Error from "../helpers/Error";
import Loading from "../helpers/Loading";
import PhotoContent from "../components/Photo/PhotoContent";
import Head from "../helpers/Head";
import { useDispatch, useSelector } from "react-redux";
import { fetchPhoto } from "../store/photo";

const Photo = () => {
  const { id } = useParams();
  // const { data, loading, error, request } = useFetch()

  const { data, loading, error } = useSelector((state) => state.photo);

  const dispatch = useDispatch();

  useEffect(() => {
    // const { url, options } = PHOTO_GET(id)
    // request(url, options)
    dispatch(fetchPhoto(id));
  }, [id, dispatch]);

  if (error) return <Error error={error} />;
  if (loading) return <Loading />;
  if (data) {
    return (
      <section className="container mainContainer">
        <Head title={data.photo.title} description="" />
        <PhotoContent single />
      </section>
    );
  }

  return null;
};

export default Photo;
