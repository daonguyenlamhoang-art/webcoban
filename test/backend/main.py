from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import models
import schemas
from database import engine, get_db

models.Base.metadata.create_all(bind=engine)
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/login")
def login(data: schemas.LoginRequest, db: Session = Depends(get_db)):
    user = db.query(models.TaiKhoan).filter(
        models.TaiKhoan.ten_dang_nhap == data.ten_dang_nhap,
        models.TaiKhoan.mat_khau == data.mat_khau
    ).first()
    if not user:
        raise HTTPException(status_code=401, detail="sai tài khoản hoặc mật khẩu")
    return {
        "message": "Đăng nhập thành công",
        "user": {"id": user.id, "ten_dang_nhap": user.ten_dang_nhap, "ho_ten": user.ho_ten}
    }

@app.post("/logout")
def logout():
    return {"message": "đăng xuất thành công"}

@app.get("/monhoc")
def get_monhoc(db: Session = Depends(get_db)):
    return db.query(models.MonHoc).all()

@app.post("/monhoc")
def create_monhoc(data: schemas.MonHocCreate, db: Session = Depends(get_db)):
    mon = models.MonHoc(
        ma_mon=data.ma_mon,
        ten_mon=data.ten_mon,
        so_tin_chi=data.so_tin_chi,
        giang_vien=data.giang_vien
    )
    db.add(mon)
    db.commit()
    db.refresh(mon)
    return mon


@app.put("/monhoc/{id}")
def update_monhoc(id: int, data: schemas.MonHocCreate, db: Session = Depends(get_db)):
    mon = db.query(models.MonHoc).filter(models.MonHoc.id == id).first()
    if not mon:
        raise HTTPException(status_code=404, detail="không tìm thấy môn học")
    mon.ma_mon = data.ma_mon
    mon.ten_mon = data.ten_mon
    mon.so_tin_chi = data.so_tin_chi
    mon.giang_vien = data.giang_vien
    db.commit()
    db.refresh(mon)
    return mon


@app.delete("/monhoc/{id}")
def delete_monhoc(id: int, db: Session = Depends(get_db)):
    mon = db.query(models.MonHoc).filter(models.MonHoc.id == id).first()
    if not mon:
        raise HTTPException(status_code=404, detail="Không tìm thấy môn học")
    db.delete(mon)
    db.commit()
    return {"message": "Xóa thành công"}
