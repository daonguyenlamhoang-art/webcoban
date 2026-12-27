from pydantic import BaseModel
class LoginRequest(BaseModel):
    ten_dang_nhap: str
    mat_khau: str
class MonHocCreate(BaseModel):
    ma_mon: str
    ten_mon: str
    so_tin_chi: int
    giang_vien: str = ""
