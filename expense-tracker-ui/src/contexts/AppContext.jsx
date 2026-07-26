// src/contexts/AppContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";
import { api } from "../service/Api";
import {
  createOrganization,
  updateOrganization,
  getOrganization
} from "../service/Organization";
import {
  getDepartments,
  createDepartment,
  updateDepartment as updateDepartmentAPI,
  deleteDepartment as deleteDepartmentAPI
} from "../service/Department";
import { getUsers, createUser as createUserAPI, updateUser as updateUserAPI, deleteUser as deleteUserAPI } from "../service/User";
import { getExpenses, createExpense as createExpenseAPI, updateExpense as updateExpenseAPI, deleteExpense as deleteExpenseAPI } from "../service/Expense";
import { getVendors, createVendor as createVendorAPI, updateVendor as updateVendorAPI, deleteVendor as deleteVendorAPI } from "../service/Vendor";
import { getClaims, createClaim as createClaimAPI, updateClaim as updateClaimAPI } from "../service/Claim";
import { getRoles } from "../service/Role";

const extractArray = (data, keyName) => {
  if (!data) return [];
  if (Array.isArray(data)) return data;
  if (Array.isArray(data.data)) return data.data;
  if (Array.isArray(data.results)) return data.results;
  if (keyName && Array.isArray(data[keyName])) return data[keyName];
  return [];
};

const DEFAULT_ROLES = [
  {
    roleId: "ROL001",
    name: "Super Admin",
    description: "Full unrestricted access to the entire platform.",
    createdOn: "System Default",
    permissions: [
      "user_view", "user_create", "user_edit", "user_delete",
      "role_view", "role_create", "role_edit", "role_delete",
      "dept_view", "dept_create", "dept_edit", "dept_delete",
      "expense_view", "expense_create", "expense_edit", "expense_delete", "expense_approve",
      "vendor_view", "vendor_create", "vendor_edit", "vendor_delete",
      "claims_view", "claims_verify", "claims_reject",
      "reports_view", "reports_export",
      "settings_view", "settings_manage"
    ]
  },
  {
    roleId: "ROL002",
    name: "Admin",
    description: "Organization-level administrative access.",
    createdOn: "System Default",
    permissions: [
      "user_view", "user_create", "user_edit",
      "role_view",
      "dept_view", "dept_create", "dept_edit",
      "expense_view", "expense_create", "expense_edit", "expense_approve",
      "vendor_view", "vendor_create", "vendor_edit",
      "reports_view", "reports_export"
    ]
  },
  {
    roleId: "ROL003",
    name: "Manager",
    description: "Departmental oversight and team approval authority.",
    createdOn: "System Default",
    permissions: [
      "user_view",
      "dept_view",
      "expense_view", "expense_create", "expense_edit", "expense_approve",
      "vendor_view",
      "reports_view"
    ]
  },
  {
    roleId: "ROL004",
    name: "Employee",
    description: "Standard access for day-to-day expense submission.",
    createdOn: "System Default",
    permissions: [
      "expense_view", "expense_create", "expense_edit"
    ]
  }
];

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {

  // ── Auth ──────────────────────────────────────────────
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem("currentUser");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.email) {
          const storedTime = localStorage.getItem(`password_last_changed_${parsed.email.toLowerCase()}`);
          if (storedTime) {
            parsed.password_last_changed = storedTime;
          }
        }
        return parsed;
      }
      return null;
    } catch (e) {
      console.error("Error parsing currentUser:", e);
      return null;
    }
  });

  const [organization, setOrganization] = useState(null);

  const fetchOrganization = async () => {
    try {
      const orgId = currentUser?.organization_id;
      if (!orgId) return;
      const response = await api.get(`organizations/${orgId}/`);
      setOrganization(response.data.data || response.data);
    } catch (error) {
      console.error("Error fetching organization:", error);
    }
  };

  useEffect(() => {
    localStorage.setItem("isLoggedIn", isLoggedIn ? "true" : "false");
  }, [isLoggedIn]);

  useEffect(() => {
    if (currentUser) {
      fetchOrganization();
    }
  }, [currentUser]);

  // ── Layout Navigation States ──────────────────────────
  const [page, setPageState] = useState(window.location.hash.replace("#", "") || "dashboard");
  const [roles, setRoles] = useState([]);
  const [departmentFilter, setDepartmentFilter] = useState("All Departments");

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "") || "dashboard";
      setPageState(hash);
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const setPage = (newPage) => {
    window.location.hash = newPage;
    setPageState(newPage);
  };

  const [pendingOrganization, setPendingOrganization] = useState(null);

  // ── Data ──────────────────────────────────────────────
  const [users, setUsers] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [claims, setClaims] = useState([]);

  // Async loader helper to fetch database records via api routes
  const loadUserData = async (user) => {
    // Make sure we load if user exists. Even if orgId is missing in some backends, we should attempt to load.
    if (user) {
      const orgId = user.organization_id || user.organizationId || user.organization || user.orgId;
      try {
        // Fetch organization details (if we have an ID)
        if (orgId) {
          try {
            const orgResponse = await getOrganization(orgId);
            setOrganization(orgResponse.data?.data || orgResponse.data);
          } catch (err) {
            console.error("Error loading organization data:", err);
          }
        }



        // Fetch roles from backend
        let rolesData = [];
        try {
          const rolesResponse = await getRoles(orgId);
          const fetchedRoles = extractArray(rolesResponse.data, "roles");
          
          let storedRoles = [];
          try {
            const stored = localStorage.getItem(`roles_${orgId}`);
            if (stored) storedRoles = JSON.parse(stored);
          } catch(err) {
            console.error("Error reading stored roles:", err);
          }

          if (!fetchedRoles || fetchedRoles.length === 0) {
            if (storedRoles && storedRoles.length > 0) {
              rolesData = storedRoles;
            } else {
              rolesData = DEFAULT_ROLES;
            }
          } else {
            // Merge fetched roles with stored custom roles and default permissions
            const merged = fetchedRoles.map(r => {
              const name = r.role_name || r.name;
              const defaultRole = DEFAULT_ROLES.find(dr => dr.name === name);
              const storedRole = storedRoles.find(sr => sr.name === name);
              return {
                ...r,
                roleId: r.role_id || r.roleId || r.id,
                name: name,
                description: r.description || (defaultRole ? defaultRole.description : ""),
                createdOn: r.created_at ? r.created_at.split("T")[0] : (defaultRole ? defaultRole.createdOn : "System Default"),
                permissions: r.permissions && r.permissions.length > 0 
                  ? r.permissions 
                  : (storedRole && storedRole.permissions && storedRole.permissions.length > 0 
                      ? storedRole.permissions 
                      : (defaultRole ? defaultRole.permissions : []))
              };
            });

            // Append stored custom roles that are not present in backend
            if (Array.isArray(storedRoles)) {
              storedRoles.forEach(sr => {
                const name = sr.role_name || sr.name;
                const exists = merged.some(mr => mr.name === name);
                if (!exists) {
                  merged.push({
                    ...sr,
                    roleId: sr.roleId || sr.id,
                    name: name
                  });
                }
              });
            }
            rolesData = merged;
          }
          setRoles(rolesData);
        } catch(e) {
          console.error("Error fetching roles:", e);
          const stored = localStorage.getItem(`roles_${orgId}`);
          if (stored) {
            try {
              rolesData = JSON.parse(stored);
              setRoles(rolesData);
            } catch(jsonErr) {
              rolesData = DEFAULT_ROLES;
              setRoles(rolesData);
            }
          } else {
            rolesData = DEFAULT_ROLES;
            setRoles(rolesData);
          }
        }

        // Fetch departments from backend
        let deptsData = [];
        try {
          const deptsResponse = await getDepartments(orgId);
          const deptsDataFetched = extractArray(deptsResponse.data, "departments");
          deptsData = deptsDataFetched.map(dept => ({
            ...dept,
            id: dept.department_id || dept.id,
            deptId: dept.department_id || dept.deptId,
            name: dept.department_name || dept.name,
            description: dept.description || "",
            status: dept.is_active !== false ? "Active" : "Inactive",
            headId: dept.department_head || null
          }));
          setDepartments(deptsData);
        } catch(e) {
          console.error("Error fetching departments:", e);
        }

        // Fetch users from backend
        try {
          const usersResponse = await getUsers(orgId);
          const usersData = extractArray(usersResponse.data, "users").map(u => {
            const r = rolesData.find(role => (role.roleId || role.id) === u.role);
            const roleName = u.role_name || (r ? r.name : u.role);
            
            const d = deptsData.find(dept => (dept.deptId || dept.id) === u.department);
            const deptName = u.department_name || (d ? d.name : u.department);
            
            return {
              ...u,
              id: u.user_id || u.id,
              name: u.employee_name || u.name,
              role: roleName,
              department: deptName,
              phone: u.mobile || u.phone,
              status: u.is_active !== false ? "Active" : "Inactive",
              joinedOn: u.created_at ? new Date(u.created_at).toLocaleDateString() : "—"
            };
          });
          // Auto-sync missing department head accesses for all managers
          usersData.forEach(u => {
            if (u.role === "Manager") {
              const headedDepts = deptsData.filter(d => 
                d.headId === u.id || 
                d.department_head === u.id
              );
              const currentAccess = u.department_access || [];
              const missingDepts = headedDepts.filter(d => !currentAccess.includes(d.id || d.deptId));
              if (missingDepts.length > 0) {
                const updatedAccess = [...currentAccess, ...missingDepts.map(d => d.id || d.deptId)];
                u.department_access = updatedAccess;
                // Call API in background
                (async () => {
                  try {
                    await updateUserAPI(orgId, u.id, { department_access: updatedAccess });
                  } catch (err) {
                    console.error(`Failed to auto-sync department access for manager ${u.name}`, err);
                  }
                })();
              }
            }
          });

          setUsers(usersData);

          // Update currentUser with the real database properties (id, role_name, etc.)
          if (user && user.email) {
            const actualUser = usersData.find(u => u.email.toLowerCase() === user.email.toLowerCase());
            if (actualUser) {
              const needsPatch = !user.id || 
                                 user.role !== actualUser.role || 
                                 user.department !== actualUser.department ||
                                 JSON.stringify(user.department_access) !== JSON.stringify(actualUser.department_access);
              if (needsPatch) {
                const patchedUser = { ...user, ...actualUser, organization_id: user.organization_id || actualUser.organization_id || actualUser.organization };
                setCurrentUser(patchedUser);
                localStorage.setItem("currentUser", JSON.stringify(patchedUser));
              }
            }
          }
        } catch(e) {
          console.error("Error fetching users:", e);
        }

        // Fetch vendors from backend
        let vendorsData = [];
        try {
          const vendorsResponse = await getVendors(orgId);
          const fetchedVendors = extractArray(vendorsResponse.data, "vendors");
          vendorsData = fetchedVendors.map(v => ({
            ...v,
            id: v.vendor_id || v.id,
            vendorId: v.vendor_id || v.id,
            name: v.vendor_name || v.name,
            category: v.category || "",
            contactPerson: v.contact_person || v.contactPerson || "",
            contact: v.email || v.contact || "",
            phone: v.mobile || v.phone || "",
            address: v.address || "",
            status: v.is_active !== false ? "Active" : "Inactive"
          }));
          setVendors(vendorsData);
        } catch(e) {
          console.error("Error fetching vendors:", e);
        }

        let expensesDataMapped = [];
        // Fetch expenses from backend
        try {
          const expensesResponse = await getExpenses(orgId);
          const fetchedExpenses = extractArray(expensesResponse.data, "expenses");
          expensesDataMapped = fetchedExpenses.map(e => {
            const deptObj = deptsData.find(d => d.id === e.department || d.deptId === e.department);
            const vendorObj = vendorsData.find(v => v.id === e.vendor || v.vendorId === e.vendor);
            
            let mappedStatus = e.status;
            if (e.status === "Approved" || e.approval_stage === "Completed") {
              mappedStatus = "Approved";
            } else if (e.status === "Rejected") {
              mappedStatus = "Rejected";
            } else if (e.status === "Pending") {
              mappedStatus = e.approval_stage || "Pending Approval";
            }

            return {
              ...e,
              id: e.expense_id || e.id,
              createdBy: e.created_by || e.createdBy || (e.created_by_id ? e.created_by_id : undefined),
              department: deptObj ? deptObj.name : e.department,
              vendor: vendorObj ? vendorObj.name : (e.vendor || ""),
              title: e.expense_title || e.title,
              description: e.description || "",
              date: e.expense_date || e.date,
              category: e.expense_type || e.category || "",
              type: e.approval_type === "With Approval" ? "with" : "without",
              status: mappedStatus
            };
          });
          setExpenses(expensesDataMapped);
        } catch(e) {
          console.error("Error fetching expenses:", e);
        }
        
        // Fetch claims from backend
        try {
          const claimsResponse = await getClaims(orgId);
          const fetchedClaims = extractArray(claimsResponse.data, "claims");
          setClaims(fetchedClaims.map(c => {
            // Expenses state hasn't updated yet in this render, so use expensesDataMapped
            // The expense field in Claim might be an ID or a nested object, but typically an ID.
            const relatedExpense = (typeof expensesDataMapped !== "undefined" ? expensesDataMapped : expenses).find(e => e.id === c.expense || e.expense_id === c.expense) || {};
            
            const deptObj = deptsData.find(d => d.id === c.department || d.deptId === c.department);
            const deptName = deptObj ? deptObj.name : c.department;

            let mappedStatus = c.status;
            if (c.status === "Approved" || c.approval_stage === "Completed") {
              mappedStatus = "Approved";
            } else if (c.status === "Rejected") {
              mappedStatus = "Rejected";
            } else if (c.status === "Pending") {
              mappedStatus = c.approval_stage || "Pending Approval";
            }

            return {
              ...c,
              id: c.claim_id || c.claim || c.id,
              claimNumber: c.claim_number || c.claimNumber,
              amount: c.claim_amount || c.amount,
              date: c.claim_date || c.date,
              reason: c.claim_reason || c.reason,
              status: mappedStatus,
              
              // Pull properties from the related expense
              attachment: c.attachment || relatedExpense.attachment,
              description: c.claim_reason || c.description || relatedExpense.description || "",
              vendor: relatedExpense.vendor || c.vendor || "",
              category: c.category || relatedExpense.category,
              department: deptName,
              title: c.title || relatedExpense.title
            };
          }));
        } catch(e) {
          console.error("Error fetching claims:", e);
        }

      } catch (error) {
        console.error("Error loading application scoped data:", error);
      }
    } else {
      setOrganization(null);
      setUsers([]);
      setDepartments([]);
      setExpenses([]);
      setVendors([]);
      setClaims([]);
    }
  };

  const refreshClaimsList = async (orgId, currentExpensesList) => {
    try {
      const claimsResponse = await getClaims(orgId);
      const fetchedClaims = extractArray(claimsResponse.data, "claims");
      setClaims(fetchedClaims.map(c => {
        const relatedExpense = (currentExpensesList || expenses).find(e => e.id === c.expense || e.expense_id === c.expense) || {};
        const deptObj = departments.find(d => d.id === c.department || d.deptId === c.department);
        const deptName = deptObj ? deptObj.name : c.department;
        
        let mappedStatus = c.status;
        if (c.status === "Approved" || c.approval_stage === "Completed") {
          mappedStatus = "Approved";
        } else if (c.status === "Rejected") {
          mappedStatus = "Rejected";
        } else if (c.status === "Pending") {
          mappedStatus = c.approval_stage || "Pending Approval";
        }
        
        return {
          ...c,
          id: c.claim_id || c.claim || c.id,
          claimNumber: c.claim_number || c.claimNumber,
          amount: c.claim_amount || c.amount,
          date: c.claim_date || c.date,
          reason: c.claim_reason || c.reason,
          status: mappedStatus,
          attachment: c.attachment || relatedExpense.attachment,
          description: c.claim_reason || c.description || relatedExpense.description || "",
          vendor: relatedExpense.vendor || c.vendor || "",
          category: c.category || relatedExpense.category,
          department: deptName,
          title: c.title || relatedExpense.title
        };
      }));
    } catch (e) {
      console.error("Error refreshing claims list:", e);
    }
  };

  // When currentUser changes or logs in/out, trigger data reload from database
  useEffect(() => {
    loadUserData(currentUser);
  }, [currentUser]);

  // ──────────────────────────────────────────────────────
  // CREATE ORGANIZATION
  // ──────────────────────────────────────────────────────
  const createOrganizationHandler = async ({
    orgName,
    email,
    password,
  }) => {
    const pendingOrg = {
      orgName,
      email,
      password,
    };
    console.log("createOrganizationHandler called");
    setPendingOrganization(pendingOrg);
    setPageState("org-setup");
    console.log("Navigating to org-setup");
    window.location.hash = "org-setup";
  };

  const completeOrganizationSetup = async (details) => {
    console.log("completeOrganizationSetup called");

    const orgId = currentUser?.organization_id || currentUser?.organizationId || organization?.organization_id || organization?.id;

    if (orgId) {
      const updatePayload = {
        organization_name: details.organizationName || organization?.organization_name,
        email: details.ownerEmail,
        owner_name: details.ownerName,
        mobile: details.contactNumber,
        industry_type: details.industry,
        company_size: details.numberOfEmployees,
        primary_reporting_currency: details.currency,
        fiscal_year_starts: details.fiscalYear,
        address: details.addressLine1,
        country: details.country,
        state: details.state,
        city: details.city,
        pincode: details.pincode,
      };

      console.log("updateOrganization calling with payload:", updatePayload);
      const response = await updateOrganization(orgId, updatePayload);
      console.log("updateOrganization response:", response);
      setOrganization(response.data || response);
      return response;
    }

    const pendingOrg = pendingOrganization || {};

    const payload = {
      organization_name: details.organizationName || pendingOrg.orgName,
      email: details.ownerEmail || pendingOrg.email,
      password: details.password || pendingOrg.password,
      confirm_password: details.confirmPassword || pendingOrg.password,

      owner_name: details.ownerName,
      mobile: details.contactNumber,

      industry_type: details.industry,
      company_size: details.numberOfEmployees,
      primary_reporting_currency: details.currency,
      fiscal_year_starts: details.fiscalYear,

      address: details.addressLine1,
      country: details.country,
      state: details.state,
      city: details.city,
      pincode: details.pincode,
    };

    console.log("createOrganization calling with payload:", payload);
    const response = await createOrganization(payload);
    console.log("createOrganization response:", response);

    setOrganization(response.data || response);
    setPendingOrganization(null);

    return response;
  };

  // ──────────────────────────────────────────────────────
  // LOGIN
  // ──────────────────────────────────────────────────────
  const login = async ({ email, password }) => {
    const response = await api.post("login/", {
      email,
      password,
    });
    console.log("LOGIN RESPONSE:", response.data);
    const user = {
      name: response.data.user_name,
      email: response.data.email,
      role: response.data.role,
      department: response.data.department,
      phone: response.data.mobile || response.data.phone || "",
      organization_id: response.data.organization_id || response.data.organization || response.data.organizationId,
      id: response.data.user_id || response.data.id,
      access: response.data.access,
      refresh: response.data.refresh,
      password: password,
    }

    if (user.email) {
      const storedTime = localStorage.getItem(`password_last_changed_${user.email.toLowerCase()}`);
      if (storedTime) {
        user.password_last_changed = storedTime;
      }
    }

    if (!user) {
      throw new Error("Login failed");
    }

    if (response.data.access) localStorage.setItem("access", response.data.access);
    if (response.data.refresh) localStorage.setItem("refresh", response.data.refresh);

    setCurrentUser(user);
    setIsLoggedIn(true);
    localStorage.setItem("currentUser", JSON.stringify(user));

    return user;
  };

  const loginPendingUser = (user) => {
    setCurrentUser(user);
    setIsLoggedIn(true);
    setPageState("org-setup");
    window.location.hash = "org-setup";
  };

  // ──────────────────────────────────────────────────────
  // LOGOUT
  // ──────────────────────────────────────────────────────
  const logout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("isLoggedIn");
    setCurrentUser(null);
    setIsLoggedIn(false);
    setPage("dashboard");
  };

  // ── Helper to sync department heads dynamically based on Manager roles ──
  const syncDepartmentHeads = (storedUsers, storedDepts, orgId) => {
    return storedDepts;
  };

  // ──────────────────────────────────────────────────────
  // USERS CRUD 
  // ──────────────────────────────────────────────────────
  const addUser = async (user) => {
    try {
      // Find IDs for role and department
      const selectedRole = roles.find(r => r.name === user.role);
      const selectedDept = departments.find(d => d.name === user.department);

      let deptAccessIds = [];
      if (user.departmentAccess && Array.isArray(user.departmentAccess)) {
        deptAccessIds = user.departmentAccess.map(name => {
          const d = departments.find(dept => dept.name === name);
          return d ? (d.deptId || d.id) : null;
        }).filter(Boolean);
      }

      const payload = {
        ...user,
        employee_name: user.name,
        mobile: user.phone,
        role: selectedRole ? (selectedRole.roleId || selectedRole.id) : undefined,
        department: selectedDept ? (selectedDept.deptId || selectedDept.id) : null,
        department_access: deptAccessIds,
        organization: currentUser?.organization_id,
        is_active: user.status === "Active" ? true : false,
      };

      if (user.confirmPassword) {
        payload.confirm_password = user.confirmPassword;
      }

      const response = await createUserAPI(currentUser?.organization_id, payload);
      const data = response.data?.data || response.data;
      const newUser = {
        ...data,
        id: data.user_id || data.id,
        name: data.employee_name || data.name,
        role: data.role_name || user.role,
        department: data.department_name || user.department,
        departmentAccess: user.departmentAccess || [],
        phone: data.mobile || user.phone,
        status: data.is_active !== false ? "Active" : "Inactive"
      };
      
      setUsers(prev => {
        const updated = [...prev, newUser];
        setDepartments(prevDepts => syncDepartmentHeads(updated, prevDepts, currentUser.organization_id));
        return updated;
      });
      return newUser;
    } catch (error) {
      console.error("Error creating user:", error);
      throw error;
    }
  };

  const updateUser = async (id, updatedData) => {
    try {
      // Find IDs for role and department if they are provided as strings
      const selectedRole = roles.find(r => r.name === updatedData.role);
      const selectedDept = departments.find(d => d.name === updatedData.department);

      const payload = {
        ...updatedData,
        ...(updatedData.name ? { employee_name: updatedData.name } : {}),
        ...(updatedData.phone ? { mobile: updatedData.phone } : {}),
      };

      if (updatedData.departmentAccess && Array.isArray(updatedData.departmentAccess)) {
        payload.department_access = updatedData.departmentAccess.map(name => {
          const d = departments.find(dept => dept.name === name);
          return d ? (d.deptId || d.id) : null;
        }).filter(Boolean);
      }

      if (updatedData.role) {
        const selectedRole = roles.find(r => r.name === updatedData.role);
        if (selectedRole) {
          payload.role = selectedRole.roleId || selectedRole.id;
        } else {
          const defaultRole = DEFAULT_ROLES.find(r => r.name === updatedData.role);
          if (defaultRole) payload.role = defaultRole.roleId;
        }
      }
      if (selectedDept) {
        payload.department = selectedDept.deptId || selectedDept.id;
      } else {
        payload.department = null;
      }
      if (updatedData.confirmPassword) payload.confirm_password = updatedData.confirmPassword;
      if (updatedData.status !== undefined) {
        payload.is_active = updatedData.status === "Active" ? true : false;
      }

      const response = await updateUserAPI(currentUser?.organization_id, id, payload);
      const data = response.data?.data || response.data;
      
      setUsers(prev => {
        const updatedUsers = prev.map(user =>
          (user.id === id || user.user_id === id) ? { 
            ...user, 
            ...data, 
            id: data.user_id || data.id, 
            name: data.employee_name || data.name,
            role: data.role_name || user.role,
            department: data.department_name || user.department,
            phone: data.mobile || user.phone,
            status: data.is_active !== false ? "Active" : "Inactive"
          } : user
        );
        setDepartments(prevDepts => syncDepartmentHeads(updatedUsers, prevDepts, currentUser.organization_id));
        return updatedUsers;
      });

      if (currentUser?.id === id || currentUser?.user_id === id) {
        const updatedCurrentUser = { 
          ...currentUser, 
          ...data, 
          ...(updatedData.password_last_changed ? { password_last_changed: updatedData.password_last_changed } : {}),
          ...(updatedData.password ? { password: updatedData.password } : {}),
          name: data.employee_name || data.name || currentUser.name,
          role: data.role_name || updatedData.role || currentUser.role,
          department: data.department_name || updatedData.department || currentUser.department
        };
        if (updatedCurrentUser.email && updatedData.password_last_changed) {
          localStorage.setItem(`password_last_changed_${updatedCurrentUser.email.toLowerCase()}`, updatedData.password_last_changed);
        }
        setCurrentUser(updatedCurrentUser);
        localStorage.setItem("currentUser", JSON.stringify(updatedCurrentUser));
      }
      return data;
    } catch (error) {
      console.error("Error updating user:", error);
      throw error;
    }
  };

  const deleteUser = async (id) => {
    try {
      await deleteUserAPI(currentUser?.organization_id, id);
      setUsers(prev => {
        const updatedUsers = prev.map(user => 
          (user.id === id || user.user_id === id) ? { ...user, status: "Inactive" } : user
        );
        setDepartments(prevDepts => syncDepartmentHeads(updatedUsers, prevDepts, currentUser.organization_id));
        return updatedUsers;
      });
    } catch (error) {
      console.error("Error deleting user:", error);
      throw error;
    }
  };

  const fetchUsers = async (status = "active") => {
    const orgId = currentUser?.organization_id || currentUser?.organizationId || organization?.organization_id || organization?.id;
    if (!orgId) return;
    try {
      const usersResponse = await getUsers(orgId, status);
      const extractArray = (data, keyName) => {
        if (!data) return [];
        if (Array.isArray(data)) return data;
        if (Array.isArray(data.data)) return data.data;
        if (Array.isArray(data.results)) return data.results;
        if (keyName && Array.isArray(data[keyName])) return data[keyName];
        return [];
      };
      const usersData = extractArray(usersResponse.data, "users").map(u => {
        let roleName = u.role_name || u.role;
        const roleObj = (roles && roles.length ? roles : DEFAULT_ROLES).find(r => (r.roleId || r.id) === u.role);
        if (roleObj) roleName = roleObj.name;

        let deptName = u.department_name || u.department;
        if (departments && departments.length) {
          const deptObj = departments.find(d => (d.deptId || d.id) === u.department);
          if (deptObj) deptName = deptObj.name;
        }

        return {
          ...u,
          id: u.user_id || u.id,
          name: u.employee_name || u.name,
          role: roleName,
          department: deptName,
          phone: u.mobile || u.phone,
          status: u.is_active !== false ? "Active" : "Inactive",
          joinedOn: u.created_at ? new Date(u.created_at).toLocaleDateString() : "—"
        };
      });
      setUsers(usersData);
    } catch(e) {
      console.error("Error fetching users by status:", e);
    }
  };

  // ──────────────────────────────────────────────────────
  // DEPARTMENTS CRUD
  // ──────────────────────────────────────────────────────
  const addDepartment = async (dept) => {
    try {
      const payload = {
        department_name: dept.name,
        description: dept.description,
        organization: currentUser?.organization_id,
        is_active: dept.status === "Active" ? true : false,
        department_head: dept.head || null,
      };
      const response = await createDepartment(currentUser?.organization_id, payload);
      const data = response.data?.data || response.data;
      const newDept = {
        ...data,
        id: data.department_id || data.id,
        deptId: data.department_id || data.deptId,
        name: data.department_name || data.name,
        description: data.description || "",
        status: data.is_active !== false ? "Active" : "Inactive",
        headId: data.department_head || null
      };
      setDepartments(prev => [...prev, newDept]);
      return newDept;
    } catch (error) {
      console.error("Error creating department:", error);
      throw error;
    }
  };

  const updateDepartment = async (id, updatedData) => {
    try {
      const payload = {
        department_name: updatedData.name,
        description: updatedData.description,
        is_active: updatedData.status === "Active" ? true : false,
        department_head: updatedData.head || null,
      };
      const response = await updateDepartmentAPI(currentUser?.organization_id, id, payload);
      const data = response.data?.data || response.data;

      const targetedDept = departments.find(d => d.id === id || d.deptId === id);
      const oldName = targetedDept ? targetedDept.name : "";

      setDepartments(prev => prev.map(dept =>
        (dept.id === id || dept.deptId === id) ? {
          ...dept,
          name: data.department_name || data.name,
          description: data.description || "",
          status: data.is_active !== false ? "Active" : "Inactive",
          headId: data.department_head || null
        } : dept
      ));

      if (oldName && updatedData.name && oldName !== updatedData.name) {
        // Backend handles cascading updates generally, but we'll reload users/expenses to be safe
        loadUserData(currentUser);

        if (departmentFilter === oldName) {
          setDepartmentFilter(updatedData.name);
        }
      }
      return data;
    } catch (error) {
      console.error("Error updating department:", error);
      throw error;
    }
  };

  const deleteDepartment = async (id) => {
    try {
      await deleteDepartmentAPI(currentUser?.organization_id, id);
      setDepartments(prev => prev.filter(d => d.id !== id && d.deptId !== id));
      loadUserData(currentUser); // Refresh related data if backend clears out users' dept associations
    } catch (error) {
      console.error("Error deleting department:", error);
      throw error;
    }
  };

  const assignDepartmentHead = async (deptId, managerId) => {
    try {
      // Need to potentially update backend logic, but locally we can sync logic
      const targetedDept = departments.find(d => d.id === deptId || d.deptId === deptId);
      if (targetedDept) {
         // Optionally send an API call to set dept head if backend supports it.
         // Wait for backend to be ready, but for now we update UI state.
         setDepartments(prevDepts => {
          const updatedDepts = prevDepts.map(d => {
            if (d.id === deptId || d.deptId === deptId) {
              const manager = users.find(u => u.id === managerId || u.user_id === managerId);
              return {
                ...d,
                headId: managerId,
                head: manager ? manager.name : ""
              };
            }
            return d;
          });
          return syncDepartmentHeads(users, updatedDepts, currentUser.organization_id);
        });
      }
    } catch (e) {
      console.error("Failed to assign department head", e);
    }
  };

  // ──────────────────────────────────────────────────────
  // EXPENSES
  // ──────────────────────────────────────────────────────
  const addExpense = async (exp) => {
    try {
      const selectedDept = departments.find(d => d.name === exp.department);
      const selectedVendor = vendors.find(v => v.name === exp.vendor);

      const payload = new FormData();
      payload.append("expense_title", exp.description || "Expense");
      payload.append("description", exp.description);
      payload.append("expense_date", exp.date || new Date().toISOString().split("T")[0]);
      payload.append("expense_type", exp.category);
      payload.append("payment_method", exp.paymentMethod || exp.payment_method || "UPI");
      payload.append("amount", Number(exp.amount));
      payload.append("approval_type", exp.type === "with" ? "With Approval" : "Without Approval");
      if (currentUser?.organization_id) payload.append("organization", currentUser.organization_id);
      if (selectedDept) payload.append("department", selectedDept.id);
      if (selectedVendor) payload.append("vendor", selectedVendor.id);
      if (exp.attachmentFile) payload.append("attachment", exp.attachmentFile);

      const response = await createExpenseAPI(currentUser?.organization_id, payload);
      const data = response.data?.data || response.data;
      
      let mappedStatus = data.status;
      if (data.status === "Approved" || data.approval_stage === "Completed") {
        mappedStatus = "Approved";
      } else if (data.status === "Rejected") {
        mappedStatus = "Rejected";
      } else if (data.status === "Pending") {
        mappedStatus = data.approval_stage || "Pending Approval";
      }

      const newExp = {
        ...data,
        id: data.expense_id || data.id,
        title: data.expense_title || data.title || exp.description,
        description: data.description || exp.description,
        date: data.expense_date || data.date || payload.expense_date,
        category: data.expense_type || data.category || exp.category,
        type: data.approval_type === "With Approval" ? "with" : "without",
        createdBy: data.user || currentUser?.id,
        department: selectedDept ? selectedDept.name : data.department,
        vendor: selectedVendor ? selectedVendor.name : (data.vendor || ""),
        status: mappedStatus
      };
      setExpenses(prev => [...prev, newExp]);
      if (newExp.type === "with" && currentUser?.organization_id) {
        refreshClaimsList(currentUser.organization_id, [...expenses, newExp]);
      }
      return newExp;
    } catch (error) {
      console.error("Error creating expense:", error);
      throw error;
    }
  };

  const updateExpense = async (id, updatedData) => {
    try {
      const selectedDept = departments.find(d => d.name === updatedData.department);
      const selectedVendor = vendors.find(v => v.name === updatedData.vendor);

      const payload = new FormData();
      if (updatedData.description) {
         payload.append("expense_title", updatedData.description);
         payload.append("description", updatedData.description);
      }
      if (updatedData.date) payload.append("expense_date", updatedData.date);
      if (updatedData.category) payload.append("expense_type", updatedData.category);
      if (updatedData.paymentMethod || updatedData.payment_method) payload.append("payment_method", updatedData.paymentMethod || updatedData.payment_method);
      if (updatedData.amount) payload.append("amount", Number(updatedData.amount));
      if (updatedData.type) payload.append("approval_type", updatedData.type === "with" ? "With Approval" : "Without Approval");
      if (selectedDept) payload.append("department", selectedDept.id);
      if (selectedVendor) payload.append("vendor", selectedVendor.id);
      if (updatedData.attachmentFile) payload.append("attachment", updatedData.attachmentFile);

      const response = await updateExpenseAPI(currentUser?.organization_id, id, payload);
      const data = response.data?.data || response.data;
      
      let mappedStatus = data.status;
      if (data.status === "Approved" || data.approval_stage === "Completed") {
        mappedStatus = "Approved";
      } else if (data.status === "Rejected") {
        mappedStatus = "Rejected";
      } else if (data.status === "Pending") {
        mappedStatus = data.approval_stage || "Pending Approval";
      }

      const updatedList = expenses.map(exp =>
        (exp.id === id || exp.expense_id === id) ? {
          ...exp,
          ...data,
          id: data.expense_id || data.id,
          title: data.expense_title || updatedData.description || exp.title,
          description: data.description || updatedData.description || exp.description,
          date: data.expense_date || updatedData.date || exp.date,
          category: data.expense_type || updatedData.category || exp.category,
          type: data.approval_type === "With Approval" ? "with" : "without",
          paymentMethod: data.payment_method || updatedData.paymentMethod || exp.paymentMethod,
          department: selectedDept ? selectedDept.name : (exp.department || ""),
          vendor: selectedVendor ? selectedVendor.name : (exp.vendor || ""),
          status: mappedStatus
        } : exp
      );
      setExpenses(updatedList);
      if (currentUser?.organization_id) {
        refreshClaimsList(currentUser.organization_id, updatedList);
      }
      return data;
    } catch (error) {
      console.error("Error updating expense:", error);
      throw error;
    }
  };

  const deleteExpense = async (id) => {
    try {
      await deleteExpenseAPI(currentUser?.organization_id, id);
      setExpenses(prev => prev.filter(exp => exp.id !== id && exp.expense_id !== id));
      return true;
    } catch (error) {
      console.error("Error deleting expense:", error);
      throw error;
    }
  };

  const updateExpenseStatus = async (id, status, remarks = "") => {
    // Store previous state for rollback
    const previousExpenses = [...expenses];
    
    let expenseId = id;
    let claimId = id;
    if (id && String(id).startsWith("CLM")) {
      const matchingClaim = claims.find(c => c.id === id);
      if (matchingClaim) {
        expenseId = matchingClaim.expense;
      }
    }

    try {
      // Optimistic update
      setExpenses(prev => prev.map(exp => 
        (exp.id === expenseId || exp.expense_id === expenseId) 
          ? { ...exp, status: status } 
          : exp
      ));
      
      let response;
      const orgId = currentUser?.organization_id || "default";
      try {
        if (status === "Rejected" || status === "Reject") {
          response = await api.patch(`claims/${orgId}/${claimId}/reject/`, { remarks });
        } else if (status === "Approve") {
          response = await api.patch(`claims/${orgId}/${claimId}/approve/`);
        } else {
          response = await api.patch(`expenses/${orgId}/${expenseId}/`, { status: "Pending" });
        }
      } catch (patchErr) {
        const backendMsg = patchErr.response?.data?.message || patchErr.response?.data?.detail;
        if (backendMsg) {
          throw new Error(backendMsg);
        }
        let msg = patchErr.message;
        if (patchErr.response) {
            msg += ` | HTML/Text: ${typeof patchErr.response.data === 'string' ? patchErr.response.data.substring(0, 50) : JSON.stringify(patchErr.response.data)}`;
        }
        throw new Error(`PATCH claims/${orgId}/${claimId}/${status.toLowerCase()}/ failed: ${msg}`);
      }
      
      let detailResponse;
      try {
        detailResponse = await api.get(`expenses/${orgId}/${expenseId}/`);
      } catch (getErr) {
        throw new Error(`GET expenses/${orgId}/${expenseId}/ failed: ${getErr.message}`);
      }
      
      const updatedExpenseData = detailResponse.data?.data || detailResponse.data;
      
      const deptObj = departments.find(d => d.id === updatedExpenseData.department || d.deptId === updatedExpenseData.department);
      const vendorObj = vendors.find(v => v.id === updatedExpenseData.vendor || v.vendorId === updatedExpenseData.vendor);
      
      let mappedStatus = updatedExpenseData.status;
      if (updatedExpenseData.status === "Approved" || updatedExpenseData.approval_stage === "Completed") {
        mappedStatus = "Approved";
      } else if (updatedExpenseData.status === "Rejected") {
        mappedStatus = "Rejected";
      } else if (updatedExpenseData.status === "Pending") {
        mappedStatus = updatedExpenseData.approval_stage || "Pending Approval";
      }
      
      const mappedExpense = {
        ...updatedExpenseData,
        id: updatedExpenseData.expense_id || updatedExpenseData.id,
        createdBy: updatedExpenseData.created_by || updatedExpenseData.createdBy || (updatedExpenseData.created_by_id ? updatedExpenseData.created_by_id : undefined),
        department: deptObj ? deptObj.name : updatedExpenseData.department,
        vendor: vendorObj ? vendorObj.name : (updatedExpenseData.vendor || ""),
        title: updatedExpenseData.expense_title || updatedExpenseData.title,
        description: updatedExpenseData.description || "",
        date: updatedExpenseData.expense_date || updatedExpenseData.date,
        category: updatedExpenseData.expense_type || updatedExpenseData.category || "",
        type: updatedExpenseData.approval_type === "With Approval" ? "with" : "without",
        status: mappedStatus
      };
      
      setExpenses(prev => prev.map(exp => (exp.id === expenseId || exp.expense_id === expenseId) ? mappedExpense : exp));
      
      // Also update the claims state list to keep it in sync
      if (claimId && claimId.startsWith("CLM")) {
        let finalClaimStatus = status;
        if (status === "Approve") finalClaimStatus = "Approved";
        else if (status === "Reject" || status === "Rejected") finalClaimStatus = "Rejected";
        
        setClaims(prev => prev.map(c => 
          (c.id === claimId || c.claim === claimId || c.claim_id === claimId) 
            ? { ...c, status: finalClaimStatus } 
            : c
        ));
      }
      
      return mappedExpense;
    } catch (error) {
      console.error("Error updating expense status:", error);
      setExpenses(previousExpenses);
      throw error;
    }
  };

  // ──────────────────────────────────────────────────────
  // VENDORS
  // ──────────────────────────────────────────────────────
  const addVendor = async (vendor) => {
    try {
      const payload = {
        vendor_name: vendor.name,
        category: vendor.category,
        contact_person: vendor.contactPerson,
        email: vendor.contact,
        mobile: vendor.phone,
        address: vendor.address,
        organization: currentUser?.organization_id,
        is_active: vendor.status === "Active" ? true : false,
      };
      const response = await createVendorAPI(currentUser?.organization_id, payload);
      const data = response.data?.data || response.data;
      const newVendor = {
        ...data,
        id: data.vendor_id || data.id,
        vendorId: data.vendor_id || data.id,
        name: data.vendor_name || vendor.name,
        category: data.category || vendor.category,
        contactPerson: data.contact_person || vendor.contactPerson,
        contact: data.email || vendor.contact,
        phone: data.mobile || vendor.phone,
        address: data.address || vendor.address,
        status: data.is_active !== false ? "Active" : "Inactive"
      };
      setVendors(prev => [...prev, newVendor]);
      return newVendor;
    } catch (error) {
      console.error("Error adding vendor:", error);
      throw error;
    }
  };

  const updateVendor = async (id, updatedData) => {
    try {
      const payload = {
        ...(updatedData.name ? { vendor_name: updatedData.name } : {}),
        ...(updatedData.category ? { category: updatedData.category } : {}),
        ...(updatedData.contactPerson !== undefined ? { contact_person: updatedData.contactPerson } : {}),
        ...(updatedData.contact ? { email: updatedData.contact } : {}),
        ...(updatedData.phone ? { mobile: updatedData.phone } : {}),
        ...(updatedData.address !== undefined ? { address: updatedData.address } : {}),
        ...(updatedData.status ? { is_active: updatedData.status === "Active" } : {})
      };
      const response = await updateVendorAPI(currentUser?.organization_id, id, payload);
      const data = response.data?.data || response.data;
      setVendors(prev => prev.map(v => (v.id === id || v.vendor_id === id) ? {
        ...v,
        ...data,
        id: data.vendor_id || data.id,
        vendorId: data.vendor_id || data.id,
        name: data.vendor_name || updatedData.name || v.name,
        category: data.category || updatedData.category || v.category,
        contactPerson: data.contact_person || updatedData.contactPerson || v.contactPerson,
        contact: data.email || updatedData.contact || v.contact,
        phone: data.mobile || updatedData.phone || v.phone,
        address: data.address || updatedData.address || v.address,
        status: data.is_active !== false ? "Active" : "Inactive"
      } : v));
      return data;
    } catch (error) {
      console.error("Error updating vendor:", error);
      throw error;
    }
  };

  const deleteVendor = async (id) => {
    try {
      await deleteVendorAPI(currentUser?.organization_id, id);
      setVendors(prev => prev.filter(v => v.id !== id && v.vendor_id !== id));
    } catch (error) {
      console.error("Error deleting vendor:", error);
      throw error;
    }
  };

  // ──────────────────────────────────────────────────────
  // CLAIMS
  // ──────────────────────────────────────────────────────
  const addClaim = async (claim) => {
    try {
      const selectedExp = expenses.find(e => e.title === claim.expenseTitle || e.id === claim.expenseId);
      const selectedDept = departments.find(d => d.name === claim.department);

      const payload = {
        ...claim,
        claim_amount: claim.amount,
        claim_date: claim.date,
        claim_reason: claim.reason,
        organization: currentUser?.organization_id,
        user: currentUser?.id,
        expense: selectedExp ? selectedExp.id : undefined,
        department: selectedDept ? selectedDept.id : undefined,
      };

      const response = await createClaimAPI(currentUser?.organization_id, payload);
      const data = response.data?.data || response.data;
      const newClaim = {
        ...data,
        id: data.claim || data.id,
        status: data.status || "Pending",
        amount: data.claim_amount || claim.amount,
        date: data.claim_date || claim.date,
        reason: data.claim_reason || claim.reason,
        claimNumber: data.claim_number || claim.claimNumber || `CLM-${Math.floor(Math.random() * 10000)}`
      };
      setClaims(prev => [...prev, newClaim]);
      return newClaim;
    } catch (error) {
      console.error("Error creating claim:", error);
      throw error;
    }
  };

  const updateClaim = async (id, updatedData) => {
    try {
      const payload = {
        ...updatedData,
        organization: currentUser?.organization_id,
        ...(updatedData.amount ? { claim_amount: updatedData.amount } : {}),
        ...(updatedData.date ? { claim_date: updatedData.date } : {}),
        ...(updatedData.reason ? { claim_reason: updatedData.reason } : {}),
      };
      
      const response = await updateClaimAPI(currentUser?.organization_id, id, payload);
      const data = response.data?.data || response.data;
      
      setClaims(prev => prev.map(c =>
        (c.id === id || c.claim === id) ? { 
          ...c, 
          ...data,
          amount: data.claim_amount || updatedData.amount || c.amount,
          date: data.claim_date || updatedData.date || c.date,
          reason: data.claim_reason || updatedData.reason || c.reason
        } : c
      ));
      return data;
    } catch (error) {
      console.error("Error updating claim:", error);
      throw error;
    }
  };

  // ──────────────────────────────────────────────────────
  // Data Filtering
  // ──────────────────────────────────────────────────────
  const getVisibleExpenses = () => {
    if (!currentUser) return [];
    let filtered = [];
    if (["Admin", "Super Admin"].includes(currentUser.role)) {
      filtered = expenses;
    } else if (currentUser.role === "Manager") {
      const managerDepts = departments.filter(d => {
        const hasHeadship = d.headId === currentUser.id || d.department_head === currentUser.id || d.head === currentUser.name;
        const isPrimary = d.name === currentUser.department || d.id === currentUser.department;
        return hasHeadship || isPrimary;
      }).map(d => d.name);

      filtered = expenses.filter(e => 
        e.createdBy === currentUser.id || 
        e.user === currentUser.id ||
        e.user_id === currentUser.id ||
        managerDepts.includes(e.department)
      );
    } else {
      filtered = expenses.filter(e => e.createdBy === currentUser.id || e.user === currentUser.id || e.user_id === currentUser.id);
    }

    return filtered.map(exp => {
      const associatedClaim = claims.find(c => c.expense === exp.id || c.expense === exp.expense_id);
      if (associatedClaim && (associatedClaim.status === "Approved" || associatedClaim.status === "Rejected")) {
        return {
          ...exp,
          status: associatedClaim.status
        };
      }
      return exp;
    });
  };

  const visibleExpenses = getVisibleExpenses();
  const expenseClaims = visibleExpenses.filter(expense => expense.type === "with" || expense.approval_type === "With Approval");
  
  const allClaimsMap = new Map();
  claims.forEach(c => {
    allClaimsMap.set(c.id, c);
  });
  
  expenseClaims.forEach(ec => {
    const matchingClaim = Array.from(allClaimsMap.values()).find(c => c.expense === ec.id || c.expense === ec.expense_id);
    if (matchingClaim) {
      allClaimsMap.set(matchingClaim.id, {
        ...ec,
        ...matchingClaim,
        id: matchingClaim.id,
        department: matchingClaim.department || ec.department,
        vendor: matchingClaim.vendor || ec.vendor,
        status: matchingClaim.status || ec.status
      });
    } else {
      allClaimsMap.set(ec.id, ec);
    }
  });
  
  const visibleClaims = Array.from(allClaimsMap.values());

  return (
    <AppContext.Provider
      value={{
        isLoggedIn,
        currentUser,
        organization,

        page,
        setPage,
        departmentFilter,
        setDepartmentFilter,

        roles,
        setRoles,
        users,
        departments,
        expenses: visibleExpenses,
        vendors,
        claims: visibleClaims,

        pendingOrganization,

        createOrganizationHandler,
        completeOrganizationSetup,
        login,
        loginPendingUser,
        logout,

        addUser,
        updateUser,
        deleteUser,
        fetchUsers,
        addDepartment,
        updateDepartment,
        deleteDepartment,
        assignDepartmentHead,
        addExpense,
        updateExpense,
        deleteExpense,
        addVendor,
        updateVendor,
        deleteVendor,
        updateExpenseStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
export default AppContext;