import { useEffect, useState } from "react";
import axios from "axios";
import "./TarriffRules.css";

function TariffRules() {
  const [rules, setRules] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({});

  // FETCH RULES
  const loadTariffRules = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/tarrif-rules");
      setRules(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadTariffRules();
  }, []);

  // EDIT CLICK
  const handleEdit = (rule) => {
    setEditingId(rule.id);
    setFormData(rule);
  };

  // CANCEL
  const handleCancel = () => {
    setEditingId(null);
    setFormData({});
  };

  // INPUT CHANGE
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // SAVE
  const handleSave = async (id) => {
    try {
      await axios.put(
        `http://localhost:3000/api/tariff-rules/${id}`,
        formData
      );

      alert("Tariff updated successfully!");
      setEditingId(null);
      loadTariffRules();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container">
      <h1>Admin: Tariff Rules</h1>

      <table className="table">
        <thead>
          <tr>
            <th>Vehicle Class</th>
            <th>Plaza ID</th>
            <th>Start Time</th>
            <th>End Time</th>
            <th>Day Type</th>
            <th>Base Rate</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {rules.map((rule) => {
            const isEditing = editingId === rule.id;

            return (
              <tr key={rule.id}>
                <td>
                  <input
                    name="vehicle_class"
                    disabled={!isEditing}
                    value={isEditing ? formData.vehicle_class : rule.vehicle_class}
                    onChange={handleChange}
                  />
                </td>

                <td>
                  <input
                    name="plaza_id"
                    disabled={!isEditing}
                    value={isEditing ? formData.plaza_id : rule.plaza_id}
                    onChange={handleChange}
                  />
                </td>

                <td>
                  <input
                    type="time"
                    name="start_time"
                    disabled={!isEditing}
                    value={isEditing ? formData.start_time : rule.start_time}
                    onChange={handleChange}
                  />
                </td>

                <td>
                  <input
                    type="time"
                    name="end_time"
                    disabled={!isEditing}
                    value={isEditing ? formData.end_time : rule.end_time}
                    onChange={handleChange}
                  />
                </td>

                <td>
                  <select
                    name="day_type"
                    disabled={!isEditing}
                    value={isEditing ? formData.day_type : rule.day_type}
                    onChange={handleChange}
                  >
                    <option value="Weekday">Weekday</option>
                    <option value="Weekend">Weekend</option>
                    <option value="Any">Any</option>
                  </select>
                </td>

                <td>
                  <input
                    name="base_rate"
                    type="number"
                    disabled={!isEditing}
                    value={isEditing ? formData.base_rate : rule.base_rate}
                    onChange={handleChange}
                  />
                </td>

                <td>
                  {!isEditing ? (
                    <button className="btn btn-edit" onClick={() => handleEdit(rule)}>
                      Edit
                    </button>
                  ) : (
                    <>
                      <button
                        className="btn btn-save"
                        onClick={() => handleSave(rule.id)}
                      >
                        Save
                      </button>

                      <button className="btn btn-cancel" onClick={handleCancel}>
                        Cancel
                      </button>
                    </>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default TariffRules;