import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getCounts } from "../../http";
import { setCount } from "../../store/main-slice";
import CountsCard from './CountsCard';

const Admin = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    (async () => {
      const res = await getCounts();
      if (res.success) dispatch(setCount(res.data));
    })();
  }, []);

  const { counts } = useSelector((state) => state.mainSlice);
  const { admin = 0, employee = 0, leader = 0, team = 0 } = counts || {};

  return (
    <div className="row">
      <CountsCard title="Total Employees" icon="fa-users" count={employee} color="indigo" />
      <CountsCard title="Total Leaders" icon="fa-user-tie" count={leader} color="emerald" />
      <CountsCard title="Total Admins" icon="fa-users-cog" count={admin} color="amber" />
      <CountsCard title="Total Teams" icon="fa-layer-group" count={team} color="sky" />
    </div>
  );
};

export default Admin;