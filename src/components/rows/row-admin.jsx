import { NavLink } from "react-router-dom";

const RowAdmin = ({ index, data }) => {
    return (
        <tr>
            <td>{index}</td>
            {/* <td><figure className="avatar"> <img src={data.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name || 'User')}&size=64`} alt={data.name} /> </figure></td> */}
            <td>{data.name}</td>
            <td>{data.email}</td>
            <td>{data.mobile}</td>
            <td><div className={`badge ${data.status === 'Active' ? 'badge-primary' : 'badge-danger'}`}>{data.status}</div></td>
            <td><NavLink to={`/admin/${data.id}`} className="btn btn-secondary">Detail</NavLink></td>
        </tr>
    );
}

export default RowAdmin;