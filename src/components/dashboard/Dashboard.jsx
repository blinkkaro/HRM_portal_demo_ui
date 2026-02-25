import { useSelector } from "react-redux";
import Admin from "./Admin";
import Employee from "./Employee";
import Leader from "./Leader";

const Dashboard = () => {
  const { user } = useSelector(state => state.authSlice);

  return (
    <div className="main-content">
      {/* Page header */}
      <div className="page-header">
        <div>
          <h2>
            {user.type === 'Admin' ? '📊 Dashboard' : `👋 Welcome, ${user?.name}`}
          </h2>
          <p>
            {user.type === 'Admin'
              ? 'Overview of your organization'
              : `Here's your profile and activity summary`}
          </p>
        </div>
      </div>

      {user.type === 'Admin' ? <Admin /> : user.type === 'Leader' ? <Leader /> : <Employee />}
    </div>
  );
};

export default Dashboard;