import React, { useState } from "react";

function Ap ` p() {
	const [users, setUsers] = useState([]);
	const [searchId, setSearchId] = useState("");
	const [editIndex, setEditIndex] = useState(null);

	const [formData, setFormData] = useState({
		id: "",
		name: "",
		contact: "",
		email: "",
		address: "",
		company: "",
		designation: "",
	});

	const handleChange = (e) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	const handleAddOrUpdate = () => {
		if (!formData.id || !formData.name) {
			alert("ID and Name are required");
			return;
		}

		if (editIndex !== null) {
			const updated = [...users];
			updated[editIndex] = formData;
			setUsers(updated);
			setEditIndex(null);
		} else {
			setUsers([...users, formData]);
		}

		setFormData({ id: "", name: "", contact: "", email: "", address: "", company: "", designation: "" });
	};

	const handleEdit = (index) => {
		setFormData(users[index]);
		setEditIndex(index);
	};

	const handleDelete = (index) => {
		if (!window.confirm('Delete this user?')) return;
		setUsers(users.filter((_, i) => i !== index));
		if (editIndex === index) {
			setEditIndex(null);
			setFormData({ id: "", name: "", contact: "", email: "", address: "", company: "", designation: "" });
		}
	};

	const filteredUsers = searchId ? users.filter(u => String(u.id).includes(searchId)) : users;

	return (
		<div className="container">
			<h1>User Management System</h1>

			<div className="form-card">
				<h2>{editIndex !== null ? "Edit User" : "Add User"}</h2>
				<div className="form-grid">
					<input name="id" placeholder="ID" value={formData.id} onChange={handleChange} />
					<input name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
					<input name="contact" placeholder="Contact" value={formData.contact} onChange={handleChange} />
					<input name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
					<input name="address" placeholder="Address" value={formData.address} onChange={handleChange} />
					<input name="company" placeholder="Company" value={formData.company} onChange={handleChange} />
					<input name="designation" placeholder="Designation" value={formData.designation} onChange={handleChange} />
				</div>
				<button className="primary-btn" onClick={handleAddOrUpdate}>{editIndex !== null ? "Update User" : "Add User"}</button>
			</div>

			<div className="search-box">
				<input type="text" placeholder="Search by ID" value={searchId} onChange={(e) => setSearchId(e.target.value)} />
			</div>

			<div className="table-card">
				<h2>User List</h2>
				<table>
					<thead>
						<tr>
							<th>ID</th>
							<th>Name</th>
							<th>Contact</th>
							<th>Email</th>
							<th>Address</th>
							<th>Company</th>
							<th>Designation</th>
							<th>Actions</th>
						</tr>
					</thead>
					<tbody>
						{filteredUsers.length > 0 ? (
							filteredUsers.map((user, index) => (
								<tr key={index}>
									<td>{user.id}</td>
									<td>{user.name}</td>
									<td>{user.contact}</td>
									<td>{user.email}</td>
									<td>{user.address}</td>
									<td>{user.company}</td>
									<td>{user.designation}</td>
									<td>
										<button className="edit-btn" onClick={() => handleEdit(index)}>Edit</button>
										<button className="delete-btn" onClick={() => handleDelete(index)}>Delete</button>
									</td>
								</tr>
							))
						) : (
							<tr>
								<td colSpan="8" className="no-data">No Users Found</td>
							</tr>
						)}
					</tbody>
				</table>
			</div>
		</div>
	);
}

export default App;
