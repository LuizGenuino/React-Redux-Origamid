import { useSelector } from "react-redux";
import Login from "./Login";
import Photos from "./Photos";
import Loading from "./Helpers/Loading";

const Content = () => {
  const { user, token } = useSelector((state) => state.login);

  if(user.data) return <Photos />

  if(user.loading || token.loading) return <Loading />

  return (
    <div>
      <Login />
    </div>
  );
};

export default Content;
