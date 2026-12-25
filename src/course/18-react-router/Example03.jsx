// A relative Link resolves within the route hierarchy. The item component reads the string id from useParams.
import { Link, Routes, Route, Outlet, useParams } from "react-router-dom";
function Shell() {
  return (
    <>
      <Link to="item/42">Item</Link> <Link to="/lesson/18">Back</Link>
      <Outlet />
    </>
  );
}
function Item() {
  return <p>Item {useParams().id}</p>;
}
export default function Demo() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route index element={<p>Catalog</p>} />
        <Route path="item/:id" element={<Item />} />
        <Route path="*" element={<p>Missing item</p>} />
      </Route>
    </Routes>
  );
}
