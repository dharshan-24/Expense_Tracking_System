import React, { useState } from "react";
import { useApp } from "../contexts/AppContext.jsx";
import Modal, { FormField, ModalActions } from "../components/Modal.jsx";

/* ── SVG Icons (Lucide-style custom inline SVGs) ── */
const EditIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
  </svg>
);

const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const IdIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <circle cx="9" cy="12" r="2" />
    <path d="M14 9h4M14 13h4M14 17h4M5 17h8" />
  </svg>
);

const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const BuildingIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
    <line x1="9" y1="22" x2="9" y2="16" />
    <line x1="15" y1="22" x2="15" y2="16" />
    <line x1="9" y1="16" x2="15" y2="16" />
    <path d="M8 6h.01M16 6h.01M12 6h.01M8 10h.01M16 10h.01M12 10h.01" />
  </svg>
);

const MapPinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const UsersIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const ShieldCheckIcon = ({ color = "currentColor", size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 11 2 2 4-4" />
  </svg>
);

const ClockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const MonitorIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>
);

const LockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const ActivityIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
);

const KeyIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>
  </svg>
);

const LogoutIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
    <polyline points="16 17 21 12 16 7"/>
    <line x1="21" y1="12" x2="9" y2="12"/>
  </svg>
);

/* ── UI Components ── */
const ProfileCard = ({ children, title, icon, action, badge }) => (
  <div className="profile-card">
    {(title || action || badge) && (
      <div className="card-header">
        {title && (
          <h3 className="card-title">
            {icon && <span className="card-title-icon">{icon}</span>}
            {title}
            {badge && <span className="card-title-badge">{badge}</span>}
          </h3>
        )}
        {action && <div className="card-action">{action}</div>}
      </div>
    )}
    <div className="card-body">{children}</div>
  </div>
);

const HeaderDetailField = ({ label, value, icon }) => (
  <div className="header-detail-item">
    {icon && <div className="header-detail-icon-circle">{icon}</div>}
    <div className="header-detail-text">
      <span className="header-detail-label">{label}</span>
      <span className="header-detail-value">{value || "—"}</span>
    </div>
  </div>
);

const InfoRow = ({ icon, label, value }) => (
  <div className="info-row">
    <div className="info-row-left">
      {icon && <span className="info-row-icon">{icon}</span>}
      <span className="info-row-label">{label}</span>
    </div>
    <div className="info-row-value">{value || "—"}</div>
  </div>
);

const ProfilePage = () => {
  const { currentUser, organization, logout, updateUser, completeOrganizationSetup, users, departments, setPage } = useApp();
  
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [editErrors, setEditErrors] = useState({});

  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [passwordForm, setPasswordForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [passwordErrors, setPasswordErrors] = useState({});

  const [isOrgModalOpen, setIsOrgModalOpen] = useState(false);
  const [orgForm, setOrgForm] = useState({});
  const [orgErrors, setOrgErrors] = useState({});

  const [toastMsg, setToastMsg] = useState("");

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 3000);
  };

  if (!currentUser) return null;

  const isSuperAdmin = ["Super Admin", "Admin"].includes(currentUser.role);
  const isManagerOrEmployee = ["Manager", "Employee"].includes(currentUser.role) || !isSuperAdmin;

  const orgName = organization?.name || "Test Admin";
  const orgEmail = organization?.email || currentUser?.email || "admin@gmail.com";
  const orgPhone = organization?.phone || currentUser?.phone || "9876543210";
  const orgAddress = organization?.address || "Chennai, Tamil Nadu";
  const orgMembers = users?.length || 25;

  const userDept = departments?.find(d => d.name === currentUser.department);
  const deptId = userDept?.deptId || "DEP-001";
  const deptName = currentUser.department && currentUser.department !== "—" ? currentUser.department : "Finance";
  const deptHead = userDept?.head || "Ravi Kumar";
  const deptMembers = users?.filter(u => u.department === deptName).length || 12;

  const handleEditProfile = () => {
    setEditForm({
      name: currentUser.name || "",
      phone: currentUser.phone || users?.find(u => u.id === currentUser.id)?.phone || "",
      address: currentUser.address || "",
      designation: currentUser.designation || "",
      profileImage: currentUser.profileImage || null
    });
    setEditErrors({});
    setIsEditModalOpen(true);
  };

  const handleSaveProfile = () => {
    const errs = {};
    if (!editForm.name) errs.name = "Name is required";
    if (!editForm.phone) errs.phone = "Phone is required";
    if (!editForm.address) errs.address = "Address is required";

    if (Object.keys(errs).length > 0) {
      setEditErrors(errs);
      return;
    }

    try {
      updateUser(currentUser.id, editForm);
      setIsEditModalOpen(false);
      showToast("Profile updated successfully!");
    } catch (err) {
      console.error(err);
    }
  };

  const handleChangePassword = () => {
    setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    setPasswordErrors({});
    setIsPasswordModalOpen(true);
  };

  const handleSavePassword = () => {
    const errs = {};
    if (currentUser.password && passwordForm.currentPassword !== currentUser.password) {
      errs.currentPassword = "Incorrect current password";
    }
    
    const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    if (!passRegex.test(passwordForm.newPassword)) errs.newPassword = "Password must be at least 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char.";
    
    if (passwordForm.newPassword !== passwordForm.confirmPassword) errs.confirmPassword = "Passwords do not match.";

    if (Object.keys(errs).length > 0) {
      setPasswordErrors(errs);
      return;
    }

    try {
      const now = new Date().toISOString();
      updateUser(currentUser.id, { 
        password: passwordForm.newPassword,
        password_last_changed: now 
      });
      setIsPasswordModalOpen(false);
      showToast("Password updated successfully!");
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditOrg = () => {
    setOrgForm({
      companySize: organization?.companySize || "",
      address: organization?.address || "",
      pinCode: organization?.pinCode || "",
      domain: organization?.domain || ""
    });
    setOrgErrors({});
    setIsOrgModalOpen(true);
  };

  const handleSaveOrg = () => {
    const errs = {};
    if (!orgForm.companySize) errs.companySize = "Required";
    if (!orgForm.address) errs.address = "Required";
    if (!orgForm.pinCode) errs.pinCode = "Required";

    if (Object.keys(errs).length > 0) {
      setOrgErrors(errs);
      return;
    }

    try {
      completeOrganizationSetup(orgForm);
      setIsOrgModalOpen(false);
      showToast("Organization details updated!");
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogoutAllDevices = () => {
    showToast("Successfully logged out of all other devices.");
  };

  return (
    <div className="profile-page-container">
      {toastMsg && <div className="toast-notification">{toastMsg}</div>}

      <div className="profile-inner-container">
        
        {/* Breadcrumbs & Title */}
        <div className="profile-breadcrumbs">
          <div className="breadcrumb-links">
            <span className="breadcrumb-link" onClick={() => setPage("dashboard")}>Dashboard</span>
            <span className="breadcrumb-separator">&gt;</span>
            <span className="breadcrumb-active">Profile</span>
          </div>
          <span className="breadcrumb-title">My Profile</span>
        </div>

        {/* Card 1: Profile Header Card */}
        <div className="profile-card profile-header-card">
          <div className="header-card-layout">
            <div className="avatar-section">
              <div className="avatar-wrapper-ref">
                {currentUser.profileImage ? (
                  <img src={currentUser.profileImage} alt="Profile" />
                ) : (
                  currentUser.name?.charAt(0).toUpperCase() || "U"
                )}
              </div>
              <div className="user-meta">
                <h2 className="user-name">{currentUser.name || "User"}</h2>
                <div className="role-status-row">
                  <span className="role-badge-tag">{currentUser.role || "Employee"}</span>
                  <span className="status-badge-active">
                    <span className="status-badge-dot"></span>
                    Active
                  </span>
                </div>
              </div>
            </div>
            
            <button className="btn-edit-profile-ref" onClick={handleEditProfile}>
              <EditIcon /> Edit Profile
            </button>
          </div>
          
          <div className="divider" />
          
          <div className="details-grid">
            <HeaderDetailField label="Email Address" value={currentUser.email} icon={<MailIcon />} />
            <HeaderDetailField label="Phone Number" value={currentUser.phone || users.find(u => u.id === currentUser.id)?.phone} icon={<PhoneIcon />} />
            <HeaderDetailField label="Joined Date" value={currentUser.joinedOn || "12 Jun 2026"} icon={<CalendarIcon />} />
          </div>
        </div>

        {/* Side-by-Side: Conditionally Rendered Card & Account Security */}
        <div className="profile-grid-row">
          
          {/* Card 2 (Conditional): Organization Information */}
          {isSuperAdmin && (
            <ProfileCard 
              title="Organization Information" 
              icon={<BuildingIcon />} 
            >
              <div className="card-fields-list">
                <InfoRow icon={<BuildingIcon />} label="Organization Name" value={organization?.organization_name || organization?.name || orgName} />
                <InfoRow icon={<MailIcon />} label="Organization Email" value={orgEmail} />
                <InfoRow icon={<PhoneIcon />} label="Phone Number" value={orgPhone} />
                <InfoRow icon={<MapPinIcon />} label="Address" value={orgAddress} />
                <InfoRow icon={<UsersIcon />} label="Total Members" value={orgMembers} />
              </div>
            </ProfileCard>
          )}

          {/* Card 2 (Conditional): Department Information */}
          {isManagerOrEmployee && (
            <ProfileCard 
              title="Department Information" 
              icon={<BuildingIcon />} 
            >
              <div className="card-fields-list">
                <InfoRow icon={<IdIcon />} label="Department ID" value={deptId} />
                <InfoRow icon={<BuildingIcon />} label="Department Name" value={deptName} />
                <InfoRow icon={<UsersIcon />} label="Department Head" value={deptHead} />
                <InfoRow icon={<UsersIcon />} label="Total Members" value={deptMembers} />
              </div>
            </ProfileCard>
          )}

          {/* Card 3: Account Security */}
          <ProfileCard title="Account Security" icon={<LockIcon />}>
            <div className="card-fields-list">
              <InfoRow 
                icon={<LockIcon />} 
                label="Password Last Changed" 
                value={
                  <>
                    <ShieldCheckIcon color="#16a34a" size={16} /> Secure (Last changed: {
                      (() => {
                        const date = currentUser?.password_last_changed || currentUser?.updatedAt || currentUser?.updated_at || currentUser?.created_at || currentUser?.joinedOn;
                        if (!date || date === "Unknown") return "Unknown";
                        try {
                          const d = new Date(date);
                          return isNaN(d.getTime()) ? date : d.toLocaleString();
                        } catch (e) {
                          return date;
                        }
                      })()
                    })
                  </>
                } 
              />
              <InfoRow icon={<ClockIcon />} label="Last Login" value={
                (() => {
                  const loginDate = currentUser?.last_login || currentUser?.lastLogin;
                  return loginDate ? new Date(loginDate).toLocaleString() : new Date().toLocaleString();
                })()
              } />
              <InfoRow 
                icon={<MonitorIcon />} 
                label="Last Login Device" 
                value={
                  <>
                    <MonitorIcon size={14} /> Chrome / Windows 11
                  </>
                } 
              />
              <InfoRow 
                icon={<ActivityIcon />} 
                label="Login Activity" 
                value={
                  <>
                    <span className="status-badge-dot"></span> Active Session (Current Device)
                  </>
                } 
              />
            </div>
            <div className="card-actions-row" style={{ marginTop: "1.5rem", display: "flex", gap: "1rem" }}>
              <button className="btn-outline-primary" onClick={handleChangePassword}>
                <KeyIcon /> Change Password
              </button>
              <button className="btn-outline-danger" onClick={handleLogoutAllDevices}>
                <LogoutIcon /> Logout All Devices
              </button>
            </div>
          </ProfileCard>

        </div>

      </div>

      {/* Edit Profile Modal */}
      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Profile" width="460px">
        <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem", paddingRight: "0.5rem" }}>
          <FormField 
            label="Full Name" 
            value={editForm.name || ""} 
            onChange={e => setEditForm({ ...editForm, name: e.target.value })} 
            error={editErrors.name} 
            required 
          />
          <FormField 
            label="Phone Number" 
            value={editForm.phone || ""} 
            onChange={e => setEditForm({ ...editForm, phone: e.target.value })} 
            error={editErrors.phone} 
            required 
          />
          <FormField 
            label="Designation" 
            value={editForm.designation || ""} 
            onChange={e => setEditForm({ ...editForm, designation: e.target.value })} 
            error={editErrors.designation} 
          />
          
          <div style={{ marginBottom: "0.8rem" }}>
            <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "0.3rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Address <span style={{color:"#ef4444"}}>*</span></label>
            <textarea 
              value={editForm.address || ""} 
              onChange={e => setEditForm({ ...editForm, address: e.target.value })}
              placeholder="Full Address" 
              style={{ width: "100%", padding: "0.6rem 0.8rem", borderRadius: "6px", border: `1.5px solid ${editErrors.address ? "#ef4444" : "#cbd5e1"}`, outline: "none", background: "#f8fafc", minHeight: "60px", resize: "vertical", fontFamily: "inherit", fontSize: "0.85rem" }} 
            />
            {editErrors.address && <div style={{ color: "#ef4444", fontSize: "0.75rem", marginTop: "0.2rem", fontWeight: 500 }}>{editErrors.address}</div>}
          </div>

          <div style={{ marginBottom: "0.8rem" }}>
            <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "0.3rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Add Profile Picture</label>
            <input 
              type="file" 
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = (event) => {
                    const img = new Image();
                    img.onload = () => {
                      const canvas = document.createElement("canvas");
                      const MAX_SIZE = 150;
                      let width = img.width;
                      let height = img.height;
                      if (width > height) {
                        if (width > MAX_SIZE) { height *= MAX_SIZE / width; width = MAX_SIZE; }
                      } else {
                        if (height > MAX_SIZE) { width *= MAX_SIZE / height; height = MAX_SIZE; }
                      }
                      canvas.width = width;
                      canvas.height = height;
                      const ctx = canvas.getContext("2d");
                      ctx.drawImage(img, 0, 0, width, height);
                      setEditForm({ ...editForm, profileImage: canvas.toDataURL("image/jpeg", 0.7) });
                    };
                    img.src = event.target.result;
                  };
                  reader.readAsDataURL(file);
                }
              }}
              style={{ width: "100%", padding: "0.6rem 0.8rem", borderRadius: "6px", border: "1.5px solid #cbd5e1", outline: "none", background: "#f8fafc", fontSize: "0.85rem" }}
            />
          </div>
        </div>

        <div style={{ marginTop: "1.5rem" }}>
          <ModalActions onCancel={() => setIsEditModalOpen(false)} onSubmit={handleSaveProfile} submitLabel="Save Changes" />
        </div>
      </Modal>

      {/* Change Password Modal */}
      <Modal isOpen={isPasswordModalOpen} onClose={() => setIsPasswordModalOpen(false)} title="Change Password" width="460px">
        <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem", paddingRight: "0.5rem" }}>
          <FormField 
            label="Current Password" 
            type="password"
            value={passwordForm.currentPassword} 
            onChange={e => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })} 
            error={passwordErrors.currentPassword} 
            required 
          />
          <FormField 
            label="New Password" 
            type="password"
            value={passwordForm.newPassword} 
            onChange={e => setPasswordForm({ ...passwordForm, newPassword: e.target.value })} 
            error={passwordErrors.newPassword} 
            required 
          />
          <FormField 
            label="Confirm New Password" 
            type="password"
            value={passwordForm.confirmPassword} 
            onChange={e => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })} 
            error={passwordErrors.confirmPassword} 
            required 
          />
        </div>

        <div style={{ marginTop: "1.5rem" }}>
          <ModalActions onCancel={() => setIsPasswordModalOpen(false)} onSubmit={handleSavePassword} submitLabel="Update Password" />
        </div>
      </Modal>

      {/* Edit Organization Details Modal */}
      <Modal isOpen={isOrgModalOpen} onClose={() => setIsOrgModalOpen(false)} title="Edit Organization Details" width="460px">
        <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem", paddingRight: "0.5rem" }}>
          <FormField 
            label="Company Size" 
            value={orgForm.companySize || ""} 
            onChange={e => setOrgForm({ ...orgForm, companySize: e.target.value })} 
            type="select"
            options={["1-10 Employees", "11-50 Employees", "51-200 Employees", "201-500 Employees", "500+ Employees"]}
            error={orgErrors.companySize} 
            required 
          />
          <FormField 
            label="Address" 
            value={orgForm.address || ""} 
            onChange={e => setOrgForm({ ...orgForm, address: e.target.value })} 
            error={orgErrors.address} 
            required 
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem" }}>
            <FormField 
              label="Pin Code / ZIP" 
              value={orgForm.pinCode || ""} 
              onChange={e => setOrgForm({ ...orgForm, pinCode: e.target.value })} 
              error={orgErrors.pinCode} 
              required 
            />
            <FormField 
              label="Domain (Optional)" 
              value={orgForm.domain || ""} 
              onChange={e => setOrgForm({ ...orgForm, domain: e.target.value })} 
              error={orgErrors.domain} 
            />
          </div>
        </div>

        <div style={{ marginTop: "1.5rem" }}>
          <ModalActions onCancel={() => setIsOrgModalOpen(false)} onSubmit={handleSaveOrg} submitLabel="Save Organization" />
        </div>
      </Modal>

      {/* Profile Page Specific Styles */}
      <style>{`
        .profile-page-container {
          padding: 0.75rem 2rem 2rem 2rem;
          display: flex;
          justify-content: center;
          align-items: flex-start;
          min-height: 100%;
          height: 100%;
          overflow-y: auto;
          background: #f8fafc;
          box-sizing: border-box;
          width: 100%;
        }

        .profile-inner-container {
          width: 100%;
          max-width: 1050px;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        /* ── Breadcrumbs & Title ── */
        .profile-breadcrumbs {
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
          margin-bottom: 0;
        }

        .breadcrumb-title {
          font-size: 1.85rem;
          font-weight: 700;
          color: #0f172a;
          letter-spacing: -0.025em;
        }

        .breadcrumb-links {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.8rem;
          font-weight: 500;
          color: #64748b;
        }

        .breadcrumb-link {
          color: var(--primary);
          cursor: pointer;
          transition: color 0.15s ease;
        }

        .breadcrumb-link:hover {
          color: var(--primary-hover);
          text-decoration: underline;
        }

        .breadcrumb-separator {
          color: #94a3b8;
          font-weight: 400;
        }

        .breadcrumb-active {
          color: #64748b;
        }

        /* ── Cards ── */
        .profile-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 1.75rem;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.03);
          box-sizing: border-box;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .card-title {
          font-size: 1.125rem;
          font-weight: 700;
          color: #0f172a;
          display: flex;
          align-items: center;
          gap: 0.6rem;
          margin: 0;
        }

        .card-title-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary);
        }

        .card-title-badge {
          font-size: 0.7rem;
          font-weight: 700;
          padding: 0.2rem 0.55rem;
          border-radius: 9999px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-left: 0.5rem;
          display: inline-flex;
          align-items: center;
        }

        .card-title-badge.admin-only {
          color: #2563eb;
          background: #eff6ff;
          border: 1px solid #dbeafe;
        }

        .card-title-badge.staff-only {
          color: #16a34a;
          background: #f0fdf4;
          border: 1px solid #dcfce7;
        }

        .card-header-btn {
          background: transparent;
          border: 1px solid #e2e8f0;
          border-radius: 6px;
          font-size: 0.75rem;
          padding: 0.4rem 0.8rem;
          color: #475569;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.2s ease;
        }

        .card-header-btn:hover {
          background: #f8fafc;
          border-color: #cbd5e1;
        }

        /* ── Profile Header Card Specifics ── */
        .profile-header-card {
          padding: 2rem;
        }

        .header-card-layout {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1.5rem;
        }

        .avatar-section {
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }

        .avatar-wrapper-ref {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: #2563eb;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          font-size: 2rem;
          font-weight: 700;
          flex-shrink: 0;
          overflow: hidden;
        }

        .avatar-wrapper-ref img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 50%;
        }

        .user-meta {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .user-name {
          font-size: 1.5rem;
          font-weight: 800;
          color: #0f172a;
          margin: 0;
          letter-spacing: -0.02em;
        }

        .role-status-row {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .role-badge-tag {
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.25rem 0.6rem;
          border-radius: 6px;
          color: #2563eb;
          background: #eff6ff;
          display: inline-flex;
          align-items: center;
        }

        .status-badge-active {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          background: #f0fdf4;
          color: #16a34a;
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.25rem 0.6rem;
          border-radius: 6px;
        }

        .status-badge-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: #16a34a;
          display: inline-block;
        }

        .btn-edit-profile-ref {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: #2563eb;
          color: #ffffff;
          border: none;
          border-radius: 6px;
          padding: 0.5rem 1rem;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-edit-profile-ref:hover {
          background: #1d4ed8;
        }

        .divider {
          height: 1px;
          background: #e2e8f0;
          margin: 1.5rem 0;
        }

        .details-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
        }

        /* ── Header Detail Field ── */
        .header-detail-item {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          padding: 0.5rem 1rem;
          position: relative;
          box-sizing: border-box;
        }

        .header-detail-item:not(:last-child)::after {
          content: '';
          position: absolute;
          right: 0;
          top: 15%;
          height: 70%;
          width: 1px;
          background: #e2e8f0;
        }

        .header-detail-icon-circle {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid #cbd5e1;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #2563eb;
          background: #ffffff;
          flex-shrink: 0;
        }

        .header-detail-text {
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }

        .header-detail-label {
          font-size: 0.75rem;
          font-weight: 500;
          color: #64748b;
        }

        .header-detail-value {
          font-size: 0.875rem;
          font-weight: 700;
          color: #0f172a;
        }

        /* ── Layout Grid Row ── */
        .profile-grid-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        @media (max-width: 768px) {
          .profile-grid-row {
            grid-template-columns: 1fr;
          }
          .details-grid {
            grid-template-columns: 1fr;
            gap: 0.5rem;
          }
          .header-detail-item {
            padding: 0.5rem 0;
          }
          .header-detail-item:not(:last-child)::after {
            display: none;
          }
          .profile-page-container {
            padding: 1rem;
          }
        }

        .card-fields-list {
          display: flex;
          flex-direction: column;
        }

        /* ── Info Rows ── */
        .info-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.85rem 0;
          box-sizing: border-box;
        }

        .info-row:not(:last-child) {
          border-bottom: 1px solid #f1f5f9;
        }

        .info-row-left {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: #64748b;
        }

        .info-row-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          color: #2563eb;
        }

        .info-row-label {
          font-size: 0.875rem;
          font-weight: 500;
          color: #475569;
        }

        .info-row-value {
          font-size: 0.875rem;
          font-weight: 600;
          color: #0f172a;
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        /* ── Security Action Buttons ── */
        .btn-outline-primary {
          background: #ffffff;
          color: #2563eb;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          padding: 0.6rem 1.2rem;
          font-size: 0.875rem;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          transition: all 0.2s ease;
          flex: 1;
        }

        .btn-outline-primary:hover {
          background: #eff6ff;
          border-color: #3b82f6;
        }

        .btn-outline-danger {
          background: #ffffff;
          color: #ef4444;
          border: 1px solid #fca5a5;
          border-radius: 6px;
          padding: 0.6rem 1.2rem;
          font-size: 0.875rem;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          transition: all 0.2s ease;
          flex: 1;
        }

        .btn-outline-danger:hover {
          background: #fef2f2;
          border-color: #ef4444;
        }


        .form-group-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .form-item {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .form-label {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .form-select {
          padding: 0.55rem 0.8rem;
          border: 1.5px solid #cbd5e1;
          border-radius: 6px;
          outline: none;
          font-size: 0.85rem;
          cursor: pointer;
          background: #ffffff;
          color: var(--text-primary);
          transition: border-color 0.2s ease;
        }

        .form-select:focus {
          border-color: var(--primary);
        }

        .btn-primary {
          background: var(--primary);
          color: #ffffff;
          border: none;
          border-radius: 6px;
          padding: 0.6rem 1.2rem;
          font-size: 0.875rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .btn-primary:hover {
          background: var(--primary-hover);
        }

        /* ── Quick Actions Card ── */
        .quick-actions-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .btn-action-tile {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          width: 100%;
          padding: 0.8rem 1.2rem;
          border-radius: 8px;
          border: 1px solid #cbd5e1;
          background: #ffffff;
          color: var(--text-primary);
          font-size: 0.875rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-action-tile:hover {
          background: #f8fafc;
          border-color: #94a3b8;
          transform: translateX(2px);
        }

        .btn-action-tile svg {
          color: var(--text-secondary);
          transition: color 0.2s ease;
        }
        .btn-action-tile:hover svg {
          color: var(--primary);
        }

        .btn-action-tile.logout {
          background: #fef2f2;
          border-color: #fee2e2;
          color: #dc2626;
        }
        .btn-action-tile.logout:hover {
          border-color: #fca5a5;
          background: #ffebeb;
        }
        .btn-action-tile.logout svg {
          color: #ef4444;
        }

        /* Toast notification styling */
        .toast-notification {
          position: fixed;
          top: 80px;
          right: 2rem;
          z-index: 9999;
          background: #d1fae5;
          border: 1px solid #6ee7b7;
          color: #059669;
          padding: 0.8rem 1.2rem;
          border-radius: 8px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          font-weight: 600;
          font-size: 0.85rem;
          animation: slideDown 0.3s ease;
        }

        @keyframes slideDown {
          from { transform: translateY(-10px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default ProfilePage;
