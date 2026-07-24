import { ToastContainer } from "react-toastify";
import BookmarkProvider from "./Context/Bookmarks/BookmarkProvider";
import CustomizerProvider from "./Context/Customizer/CustomizerProvider";
import Routers from "./Route/Index";

function App() {
  return (
    <>
      <CustomizerProvider>
        <BookmarkProvider>
          <Routers />
        </BookmarkProvider>
      </CustomizerProvider>
      <ToastContainer />
    </>
  );
}
export default App;
