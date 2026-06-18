import React, { useEffect, useState } from "react";
import { userApi, UserDto } from "../api/userApi";
import { useToast } from "../state/ToastContext";

interface UserManagementProps {
  onClose: () => void;
}

const roleStyles: Record<string, string> = {
  admin: "bg-[rgba(239,68,68,0.2)] text-[#fca5a5] border-[rgba(239,68,68,0.3)]",
  editor: "bg-[rgba(59,130,246,0.2)] text-[#93c5fd] border-[rgba(59,130,246,0.3)]",
  reader: "bg-[rgba(16,185,129,0.2)] text-[#6ee7b7] border-[rgba(16,185,129,0.3)]"
};

const UserManagement: React.FC<UserManagementProps> = ({ onClose }) => {
  const [users, setUsers] = useState<UserDto[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<{ [key: number]: string }>({});
  const [searchQuery, setSearchQuery] = useState("");
  const { showToast } = useToast();

  useEffect(() => {
    fetchUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const { data } = await userApi.getUsers();
      setUsers(data);
      const roleMap: { [key: number]: string } = {};
      data.forEach((user) => {
        roleMap[user.id] = user.role;
      });
      setSelectedRole(roleMap);
    } catch (err) {
      showToast("Failed to load users", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (userId: number, newRole: string) => {
    try {
      await userApi.changeUserRole(userId, newRole);
      setSelectedRole({ ...selectedRole, [userId]: newRole });
      
      // Update users list
      setUsers(
        users.map((u) =>
          u.id === userId ? { ...u, role: newRole as any } : u
        )
      );
      
      showToast("User role updated successfully", "success");
    } catch (err) {
      showToast("Failed to update user role", "error");
      // Restore previous selection
      fetchUsers();
    }
  };

  const handleDeleteUser = async (userId: number, userName: string) => {
    if (!window.confirm(`Are you sure you want to delete user "${userName}"? This action cannot be undone.`)) {
      return;
    }

    try {
      await userApi.deleteUser(userId);
      setUsers(users.filter((u) => u.id !== userId));
      showToast("User deleted successfully", "success");
    } catch (err) {
      showToast("Failed to delete user", "error");
    }
  };

  const filteredUsers = users.filter((user) =>
    user.userName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="fixed inset-0 bg-[rgba(0,0,0,0.6)] backdrop-blur-[4px] flex justify-center items-center z-[1000] animate-um-fade-in">
        <div className="bg-[rgba(243,212,199,0.15)] backdrop-blur-[10px] border border-[rgba(243,212,199,0.2)] rounded-[14px] shadow-[0_16px_40px_rgba(0,0,0,0.4)] w-[90%] max-w-[800px] max-h-[85vh] flex flex-col relative box-border animate-um-slide-up overflow-hidden text-[#e0e0e0] p-[40px] text-center text-[rgba(243,212,199,0.9)] font-medium items-center justify-center min-h-[200px]">
          Loading users...
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-[rgba(0,0,0,0.6)] backdrop-blur-[4px] flex justify-center items-center z-[1000] animate-um-fade-in">
      <div className="bg-[rgba(243,212,199,0.15)] backdrop-blur-[10px] border border-[rgba(243,212,199,0.2)] rounded-[14px] shadow-[0_16px_40px_rgba(0,0,0,0.4)] w-[90%] max-w-[800px] max-h-[85vh] flex flex-col relative box-border animate-um-slide-up overflow-hidden text-[#e0e0e0]" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-center items-center pt-[32px] px-[32px] max-sm:px-[20px] pb-0 bg-transparent relative">
          <h2 className="m-0 mb-[24px] text-[1.5rem] font-semibold text-[rgba(243,212,199,0.9)] text-center w-full">User Management</h2>
          <button className="absolute top-[16px] right-[16px] bg-transparent border-none text-[1.25rem] leading-none text-[rgba(243,212,199,0.6)] cursor-pointer p-[8px] rounded-[8px] flex items-center justify-center transition-all duration-200 hover:bg-[rgba(243,212,199,0.1)] hover:text-[#fff]" onClick={onClose}>✕</button>
        </div>
        
        <div className="px-[32px] max-sm:px-[20px] pb-[32px] pt-0 overflow-y-auto flex-1 w-full box-border bg-transparent">
          <div className="mb-[24px] w-full flex justify-start">
            <input
              type="text"
              placeholder="Search by username..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-[10px] px-[12px] rounded-[6px] border border-[rgba(243,212,199,0.4)] text-[14px] text-[#fff] bg-[rgba(0,0,0,0.2)] box-border transition-all duration-200 ease-in-out outline-none placeholder-[rgba(243,212,199,0.6)] focus:border-[#f28e67] focus:bg-[rgba(0,0,0,0.4)] focus:shadow-[0_0_6px_rgba(242,142,103,0.5)]"
            />
          </div>
          
          <div className="flex flex-col gap-[16px] w-full">
            {filteredUsers.map((user) => {
              const currentRole = selectedRole[user.id] || user.role;
              return (
                <div key={user.id} className="grid grid-cols-[minmax(0,1fr)_100px_140px_100px] max-sm:grid-cols-1 items-center gap-[16px] max-sm:gap-[12px] py-[16px] px-[20px] bg-[rgba(0,0,0,0.2)] rounded-[8px] border border-[rgba(243,212,199,0.2)] transition-all duration-200 ease-in-out w-full box-border hover:border-[rgba(243,212,199,0.4)] hover:bg-[rgba(0,0,0,0.3)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.2)]">
                  <div className="flex items-center gap-[16px] min-w-0">
                    <div className="w-[44px] h-[44px] shrink-0 bg-[rgba(243,212,199,0.2)] text-[#fff] border border-[rgba(243,212,199,0.4)] rounded-full flex items-center justify-center text-[18px] font-semibold">
                      {user.userName.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex flex-col gap-[4px] min-w-0">
                      <span className="font-semibold text-[#fff] text-[1rem] whitespace-nowrap overflow-hidden text-ellipsis" title={user.userName}>{user.userName}</span>
                      <span className="text-[0.85rem] text-[rgba(243,212,199,0.7)] whitespace-nowrap">ID: {user.id}</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-center max-sm:justify-start items-center">
                    <span className={`inline-block py-[4px] px-[12px] rounded-[20px] text-[0.75rem] font-semibold tracking-[0.5px] text-center min-w-[60px] uppercase border ${roleStyles[currentRole.toLowerCase()] || ""}`}>
                      {currentRole.toUpperCase()}
                    </span>
                  </div>

                  <div className="flex justify-center max-sm:justify-start items-center w-full">
                    <select
                      value={currentRole}
                      onChange={(e) => handleRoleChange(user.id, e.target.value)}
                      className="w-full max-w-[130px] max-sm:max-w-full py-[10px] px-[12px] rounded-[6px] border border-[rgba(243,212,199,0.4)] text-[14px] text-[#fff] bg-[rgba(0,0,0,0.4)] box-border transition-all duration-200 ease-in-out cursor-pointer outline-none focus:border-[#f28e67] focus:bg-[rgba(0,0,0,0.6)] focus:shadow-[0_0_6px_rgba(242,142,103,0.5)]"
                    >
                      <option value="reader" className="bg-[#1e130d] text-[#fff]">Reader</option>
                      <option value="editor" className="bg-[#1e130d] text-[#fff]">Editor</option>
                      <option value="admin" className="bg-[#1e130d] text-[#fff]">Admin</option>
                    </select>
                  </div>
                  
                  <div className="flex justify-end max-sm:justify-start items-center">
                    <button
                      className="py-[10px] px-[16px] rounded-[8px] text-[14px] font-semibold cursor-pointer border-none bg-[#be130096] text-[#fff] shadow-[0_2px_8px_rgba(190,19,0,0.15)] transition-all duration-300 ease-in-out hover:bg-[#890e0096] hover:-translate-y-[2px] hover:shadow-[0_4px_12px_rgba(190,19,0,0.3)] active:translate-y-0 active:shadow-[0_1px_4px_rgba(190,19,0,0.15)]"
                      onClick={() => handleDeleteUser(user.id, user.userName)}
                      title="Delete user"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
            
            {filteredUsers.length === 0 && (
              <div className="text-center p-[48px] text-[rgba(243,212,199,0.7)] text-[1rem] bg-[rgba(0,0,0,0.2)] rounded-[8px] border border-dashed border-[rgba(243,212,199,0.3)]">
                No users match your search.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;