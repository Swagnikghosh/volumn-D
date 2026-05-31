import { Role } from "../models/role.model.js"

export const roleCreatecontroller = async (req, res) => {
  try {
    const { name, permissions } = req.body;

    if (!name || !permissions || !Array.isArray(permissions) || permissions.length === 0) {
      return res.status(400).json({ success: false, message: "Name and Permission are required" })
    }

    const exixtingRole = await Role.findOne({ name });
    if (exixtingRole) return res.status(400).json({ success: false, message: "Role already exixt" });

    const role = new Role({
      name,
      permissions

    })
    await role.save();
    return res.status(201).json({ success: true, message: "Roles created successfully" });
  } catch (error) {
    return res.status(400).json({
      status: false,
      message: error.message
    })
  }
}

export const roleGetcontroller = async(req, res) => {
   try {
      const roles = await Role.find();
      return res.status(200).json({
        success: true,
        roles,
        message: "Roles fetched successpullyy"
      })
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
}

// export const roleUpdateController=async (req,res)=>{
//   const userId=req.params;

//   if(!userId){
//     return res.status(400).json({success:true,message:"User ID not provided"});
//   }


// }

export const roleDeletecontroller = (req, res) => {

}