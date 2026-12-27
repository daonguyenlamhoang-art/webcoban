from sqlalchemy import Column, Integer, String
from database import Base

class TaiKhoan(Base):
    __tablename__ = "tai_khoan"
    id = Column(Integer, primary_key=True)
    ten_dang_nhap = Column(String(50), unique=True, nullable=False)
    mat_khau = Column(String(100), nullable=False)
    ho_ten = Column(String(100), nullable=False)

class MonHoc(Base):
    __tablename__ = "mon_hoc"
    id = Column(Integer, primary_key=True)
    ma_mon = Column(String(20), nullable=False)
    ten_mon = Column(String(150), nullable=False)
    so_tin_chi = Column(Integer, nullable=False)
    giang_vien = Column(String(100), default="")
