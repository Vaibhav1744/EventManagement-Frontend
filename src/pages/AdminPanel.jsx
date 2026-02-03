import Layout from "../components/Layout";

const AdminPanel = () => {
  return (
    <Layout>
      <div className="page-container">
        <h2>Admin Panel</h2>

        <div className="admin-card">
          <h3>College Fest</h3>
          <p>Requested by: Vaibhav</p>
          <p>Status: Pending</p>

          <button className="btn primary">Approve</button>
          <button className="btn secondary">Reject</button>
        </div>
      </div>
    </Layout>
  );
};

export default AdminPanel;
