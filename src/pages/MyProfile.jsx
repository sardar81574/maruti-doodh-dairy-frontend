
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  UserRound,
  Mail,
  Phone,
  Save,
  ArrowLeft,
  MapPin,
  Plus,
  Pencil,
  Trash2,
  Star,
  X,
  Home,
  Briefcase
} from "lucide-react";

import API from "../services/api";

const emptyAddress = {
  fullName: "",
  mobile: "",
  house: "",
  area: "",
  landmark: "",
  city: "",
  state: "",
  pincode: "",
  addressType: "HOME",
  isDefault: false
};

function MyProfile() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: ""
  });

  const [addresses, setAddresses] = useState([]);
  const [addressForm, setAddressForm] = useState(emptyAddress);
  const [editingId, setEditingId] = useState(null);
  const [showAddressForm, setShowAddressForm] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [addressSaving, setAddressSaving] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [addressError, setAddressError] = useState("");
  const [addressMessage, setAddressMessage] = useState("");

  const token = localStorage.getItem("customerToken");

  const authConfig = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };

  useEffect(() => {
    const fetchProfile = async () => {
      if (!token) {
        navigate("/customer/login");
        return;
      }

      try {
        const response = await API.get(
          "/customer/profile",
          authConfig
        );

        if (response.data.success) {
          const customer = response.data.customer;

          setFormData({
            name: customer.name || "",
            email: customer.email || "",
            mobile: customer.mobile || ""
          });

          setAddresses(customer.addresses || []);

          localStorage.setItem(
            "customerData",
            JSON.stringify(customer)
          );
        }
      } catch (err) {
        if (err.response?.status === 401) {
          localStorage.removeItem("customerToken");
          localStorage.removeItem("customerData");
          navigate("/customer/login");
          return;
        }

        setError(
          err.response?.data?.message ||
          "Unable to load profile."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!formData.name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.mobile.trim())) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    try {
      setSaving(true);

      const response = await API.put(
        "/customer/profile",
        {
          name: formData.name.trim(),
          mobile: formData.mobile.trim()
        },
        authConfig
      );

      if (response.data.success) {
        const customer = response.data.customer;

        setFormData({
          name: customer.name,
          email: customer.email,
          mobile: customer.mobile
        });

        localStorage.setItem(
          "customerData",
          JSON.stringify(customer)
        );

        setMessage("Profile updated successfully!");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  const openAddAddress = () => {
    setEditingId(null);
    setAddressForm({
      ...emptyAddress,
      fullName: formData.name,
      mobile: formData.mobile
    });
    setAddressError("");
    setAddressMessage("");
    setShowAddressForm(true);
  };

  const openEditAddress = (address) => {
    setEditingId(address._id);
    setAddressForm({
      fullName: address.fullName || "",
      mobile: address.mobile || "",
      house: address.house || "",
      area: address.area || "",
      landmark: address.landmark || "",
      city: address.city || "",
      state: address.state || "",
      pincode: address.pincode || "",
      addressType: address.addressType || "HOME",
      isDefault: address.isDefault || false
    });

    setAddressError("");
    setAddressMessage("");
    setShowAddressForm(true);
  };

  const handleAddressChange = (e) => {
    const { name, value, type, checked } = e.target;

    setAddressForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleAddressSubmit = async (e) => {
    e.preventDefault();

    setAddressError("");
    setAddressMessage("");

    if (!/^[0-9]{10}$/.test(addressForm.mobile.trim())) {
      setAddressError("Enter a valid 10-digit mobile number.");
      return;
    }

    if (!/^[0-9]{6}$/.test(addressForm.pincode.trim())) {
      setAddressError("Enter a valid 6-digit pincode.");
      return;
    }

    try {
      setAddressSaving(true);

      const payload = {
        ...addressForm,
        fullName: addressForm.fullName.trim(),
        mobile: addressForm.mobile.trim(),
        house: addressForm.house.trim(),
        area: addressForm.area.trim(),
        landmark: addressForm.landmark.trim(),
        city: addressForm.city.trim(),
        state: addressForm.state.trim(),
        pincode: addressForm.pincode.trim()
      };

      const response = editingId
        ? await API.put(
            `/customer/addresses/${editingId}`,
            payload,
            authConfig
          )
        : await API.post(
            "/customer/addresses",
            payload,
            authConfig
          );

      if (response.data.success) {
        setAddresses(response.data.addresses);
        setShowAddressForm(false);
        setEditingId(null);
        setAddressForm(emptyAddress);
        setAddressMessage(response.data.message);
      }
    } catch (err) {
      setAddressError(
        err.response?.data?.message ||
        "Unable to save address."
      );
    } finally {
      setAddressSaving(false);
    }
  };

  const handleDeleteAddress = async (addressId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this address?"
    );

    if (!confirmed) return;

    try {
      const response = await API.delete(
        `/customer/addresses/${addressId}`,
        authConfig
      );

      if (response.data.success) {
        setAddresses(response.data.addresses);
        setAddressMessage("Address deleted successfully.");
        setAddressError("");
      }
    } catch (err) {
      setAddressError(
        err.response?.data?.message ||
        "Unable to delete address."
      );
    }
  };

  const handleDefaultAddress = async (addressId) => {
    try {
      const response = await API.patch(
        `/customer/addresses/${addressId}/default`,
        {},
        authConfig
      );

      if (response.data.success) {
        setAddresses(response.data.addresses);
        setAddressMessage("Default address updated.");
        setAddressError("");
      }
    } catch (err) {
      setAddressError(
        err.response?.data?.message ||
        "Unable to update default address."
      );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fffdf5]">
        <p className="text-green-950 font-bold">
          Loading Profile...
        </p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#fffdf5] pb-16">

      <section className="bg-green-950 text-white text-center py-14 px-6">
        <p className="text-yellow-400 font-bold tracking-[4px]">
          CUSTOMER ACCOUNT
        </p>

        <h1 className="text-4xl md:text-5xl font-extrabold mt-4">
          My Profile
        </h1>

        <p className="text-green-100 mt-4">
          Manage your personal details and delivery addresses.
        </p>
      </section>

      <section className="max-w-5xl mx-auto px-5 py-12 space-y-10">

        {/* PERSONAL INFORMATION */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-9">

          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-green-100 text-green-950 flex items-center justify-center">
              <UserRound size={28} />
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-green-950">
                Account Information
              </h2>
              <p className="text-gray-500 text-sm">
                Update your personal details
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="block font-semibold text-gray-700 mb-2">
                Full Name
              </label>

              <div className="relative">
                <UserRound
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  maxLength={80}
                  required
                  className="w-full border border-gray-200 rounded-xl pl-12 pr-4 py-4 outline-none focus:border-green-800"
                  placeholder="Enter your name"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="email"
                  value={formData.email}
                  disabled
                  className="w-full border border-gray-200 bg-gray-50 text-gray-500 rounded-xl pl-12 pr-4 py-4 outline-none cursor-not-allowed"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-2">
                Mobile Number
              </label>

              <div className="relative">
                <Phone
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  maxLength={10}
                  required
                  className="w-full border border-gray-200 rounded-xl pl-12 pr-4 py-4 outline-none focus:border-green-800"
                  placeholder="10-digit mobile number"
                />
              </div>
            </div>

            {message && (
              <p className="bg-green-50 text-green-800 rounded-xl p-4 text-sm font-semibold">
                {message}
              </p>
            )}

            {error && (
              <p className="bg-red-50 text-red-600 rounded-xl p-4 text-sm">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={saving}
              className="w-full md:w-auto bg-green-950 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-yellow-600 transition disabled:opacity-50"
            >
              <Save size={19} />
              {saving ? "Saving..." : "Save Changes"}
            </button>

          </form>
        </div>

        {/* DELIVERY ADDRESSES */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-9">

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8">

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-yellow-100 text-green-950 flex items-center justify-center">
                <MapPin size={28} />
              </div>

              <div>
                <h2 className="text-2xl font-extrabold text-green-950">
                  Delivery Addresses
                </h2>
                <p className="text-gray-500 text-sm">
                  Manage your saved delivery locations
                </p>
              </div>
            </div>

            <button
              onClick={openAddAddress}
              className="bg-green-950 text-white px-5 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-yellow-600 transition"
            >
              <Plus size={19} />
              Add Address
            </button>
          </div>

          {addressMessage && (
            <p className="bg-green-50 text-green-800 rounded-xl p-4 mb-5 text-sm font-semibold">
              {addressMessage}
            </p>
          )}

          {addressError && (
            <p className="bg-red-50 text-red-600 rounded-xl p-4 mb-5 text-sm">
              {addressError}
            </p>
          )}

          {addresses.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-2xl">
              <MapPin
                size={42}
                className="mx-auto text-gray-300 mb-4"
              />
              <h3 className="font-bold text-gray-700 text-lg">
                No saved addresses
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                Add your delivery address to make checkout easier.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-5">

              {addresses.map((address) => (
                <div
                  key={address._id}
                  className={`border rounded-2xl p-5 ${
                    address.isDefault
                      ? "border-green-800 bg-green-50/50"
                      : "border-gray-200"
                  }`}
                >

                  <div className="flex items-center justify-between gap-3 mb-4">

                    <div className="flex items-center gap-2">
                      {address.addressType === "WORK" ? (
                        <Briefcase size={18} className="text-green-800" />
                      ) : (
                        <Home size={18} className="text-green-800" />
                      )}

                      <span className="font-bold text-green-950">
                        {address.addressType}
                      </span>
                    </div>

                    {address.isDefault && (
                      <span className="bg-green-800 text-white text-xs px-3 py-1 rounded-full font-bold">
                        DEFAULT
                      </span>
                    )}
                  </div>

                  <h3 className="font-extrabold text-gray-900">
                    {address.fullName}
                  </h3>

                  <p className="text-gray-600 text-sm mt-2 leading-6">
                    {address.house}, {address.area}
                    {address.landmark && `, ${address.landmark}`}
                    <br />
                    {address.city}, {address.state}
                    <br />
                    PIN: {address.pincode}
                  </p>

                  <p className="text-gray-600 text-sm mt-3 flex items-center gap-2">
                    <Phone size={15} />
                    {address.mobile}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-gray-200">

                    {!address.isDefault && (
                      <button
                        onClick={() => handleDefaultAddress(address._id)}
                        className="text-green-800 text-sm font-bold flex items-center gap-1"
                      >
                        <Star size={15} />
                        Set Default
                      </button>
                    )}

                    <button
                      onClick={() => openEditAddress(address)}
                      className="text-blue-700 text-sm font-bold flex items-center gap-1 ml-auto"
                    >
                      <Pencil size={15} />
                      Edit
                    </button>

                    <button
                      onClick={() => handleDeleteAddress(address._id)}
                      className="text-red-600 text-sm font-bold flex items-center gap-1"
                    >
                      <Trash2 size={15} />
                      Delete
                    </button>

                  </div>
                </div>
              ))}

            </div>
          )}
        </div>

        {/* ADDRESS FORM */}
        {showAddressForm && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-9">

            <div className="flex items-center justify-between mb-7">
              <div>
                <h2 className="text-2xl font-extrabold text-green-950">
                  {editingId ? "Edit Address" : "Add New Address"}
                </h2>
                <p className="text-gray-500 text-sm mt-1">
                  Enter your complete delivery details.
                </p>
              </div>

              <button
                onClick={() => setShowAddressForm(false)}
                className="p-2 rounded-full bg-gray-100 text-gray-600"
                aria-label="Close address form"
              >
                <X size={20} />
              </button>
            </div>

            <form
              onSubmit={handleAddressSubmit}
              className="grid sm:grid-cols-2 gap-5"
            >

              {[
                ["fullName", "Full Name", "Enter recipient name"],
                ["mobile", "Mobile Number", "10-digit mobile number"],
                ["house", "House / Flat / Building", "House or flat number"],
                ["area", "Area / Street", "Area or street name"],
                ["landmark", "Landmark (Optional)", "Nearby landmark"],
                ["city", "City", "Enter city"],
                ["state", "State", "Enter state"],
                ["pincode", "Pincode", "6-digit pincode"]
              ].map(([name, label, placeholder]) => (
                <div key={name}>
                  <label className="block font-semibold text-gray-700 mb-2">
                    {label}
                  </label>

                  <input
                    type="text"
                    name={name}
                    value={addressForm[name]}
                    onChange={handleAddressChange}
                    placeholder={placeholder}
                    required={name !== "landmark"}
                    maxLength={name === "mobile" ? 10 : name === "pincode" ? 6 : 120}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-green-800"
                  />
                </div>
              ))}

              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Address Type
                </label>

                <select
                  name="addressType"
                  value={addressForm.addressType}
                  onChange={handleAddressChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-green-800"
                >
                  <option value="HOME">Home</option>
                  <option value="WORK">Work</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>

              <label className="flex items-center gap-3 text-gray-700 font-semibold self-center">
                <input
                  type="checkbox"
                  name="isDefault"
                  checked={addressForm.isDefault}
                  onChange={handleAddressChange}
                  className="w-5 h-5 accent-green-800"
                />
                Set as default address
              </label>

              {addressError && (
                <p className="sm:col-span-2 bg-red-50 text-red-600 rounded-xl p-4 text-sm">
                  {addressError}
                </p>
              )}

              <div className="sm:col-span-2 flex flex-col sm:flex-row gap-3 pt-3">

                <button
                  type="submit"
                  disabled={addressSaving}
                  className="flex-1 bg-green-950 text-white py-4 rounded-xl font-bold hover:bg-yellow-600 transition disabled:opacity-50"
                >
                  {addressSaving
                    ? "Saving..."
                    : editingId
                      ? "Update Address"
                      : "Save Address"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowAddressForm(false)}
                  className="px-8 py-4 rounded-xl border border-gray-200 font-bold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>

              </div>

            </form>
          </div>
        )}

        <Link
          to="/customer/my-orders"
          className="flex items-center justify-center gap-2 text-green-900 font-bold"
        >
          <ArrowLeft size={18} />
          Back to My Orders
        </Link>

      </section>
    </main>
  );
}

export default MyProfile;
