const API_URL = "http://127.0.0.1:8000";
let dsMonHoc = [];
let idDangSua = "";

async function dangNhap() {
    let tenDangNhap = document.getElementById("tenDangNhap").value;
    let matKhau = document.getElementById("matKhau").value;
    let thongBao = document.getElementById("thongBaoDangNhap");
    if (tenDangNhap == "" || matKhau == "") {
        thongBao.innerText = "Nhập đủ tài khoản, mật khẩu";
        thongBao.style.color = "red";
        return;
    }
    let response = await fetch(API_URL + "/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            ten_dang_nhap: tenDangNhap,
            mat_khau: matKhau
        })
    });

    let data = await response.json();
    if (response.ok) {
        thongBao.innerText = "";
        document.getElementById("tenNguoiDung").innerText = "Xin chào: " + data.user.ho_ten;
        document.getElementById("khungDangNhap").style.display = "none";
        document.getElementById("khungChinh").style.display = "block";
        layDanhSach();
    }
    else {
        thongBao.innerText = data.detail;
        thongBao.style.color = "red";
    }
}

async function dangXuat() {
    if (confirm("Bạn có muốn đăng xuất không") == false) {
        return;
    }
    await fetch(API_URL + "/logout", { method: "POST" });
    document.getElementById("matKhau").value = "";
    document.getElementById("khungChinh").style.display = "none";
    document.getElementById("khungDangNhap").style.display = "block";
}

async function layDanhSach() {
    let response = await fetch(API_URL + "/monhoc");
    dsMonHoc = await response.json();
    hienThiBang();
}

function hienThiBang() {
    let tbody = document.getElementById("danhSachMonHoc");
    tbody.innerHTML = "";

    for (let i = 0; i < dsMonHoc.length; i++) {
        let mon = dsMonHoc[i];
        tbody.innerHTML += `
            <tr>
                <td>${i + 1}</td>
                <td>${mon.ma_mon}</td>
                <td>${mon.ten_mon}</td>
                <td>${mon.so_tin_chi}</td>
                <td>${mon.giang_vien}</td>
                <td>
                    <button class="btn-sua" onclick="chonSua(${i})">Sửa</button>
                    <button class="btn-xoa" onclick="xoaMonHoc(${mon.id})">Xóa</button>
                </td>
            </tr>
        `;
    }
}

async function luuMonHoc() {
    let maMon = document.getElementById("maMon").value;
    let tenMon = document.getElementById("tenMon").value;
    let soTinChi = document.getElementById("soTinChi").value;
    let giangVien = document.getElementById("giangVien").value;
    if (maMon == "" || tenMon == "" || soTinChi == "") {
        hienThongBao("Vui lòng nhập đầy đủ thông tin", "red");
        return;
    }

    let duLieu = {
        ma_mon: maMon,
        ten_mon: tenMon,
        so_tin_chi: Number(soTinChi),
        giang_vien: giangVien
    };

    if (idDangSua == "") {
        await fetch(API_URL + "/monhoc", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(duLieu)
        });
        hienThongBao("Thêm môn học thành công", "green");
    }
    else {
        await fetch(API_URL + "/monhoc/" + idDangSua, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(duLieu)
        });
        hienThongBao("Cập nhật thành công", "green");
    }

    huySua();
    layDanhSach();
}
function chonSua(index) {
    let mon = dsMonHoc[index];
    idDangSua = mon.id;
    document.getElementById("maMon").value = mon.ma_mon;
    document.getElementById("tenMon").value = mon.ten_mon;
    document.getElementById("soTinChi").value = mon.so_tin_chi;
    document.getElementById("giangVien").value = mon.giang_vien;
    document.getElementById("tieuDeForm").innerText = "Sửa môn học";
    document.getElementById("btnLuu").innerText = "Cập nhật";
    document.getElementById("btnHuy").style.display = "inline";
}
function huySua() {
    idDangSua = "";
    document.getElementById("maMon").value = "";
    document.getElementById("tenMon").value = "";
    document.getElementById("soTinChi").value = "";
    document.getElementById("giangVien").value = "";
    document.getElementById("tieuDeForm").innerText = "Thêm môn học mới";
    document.getElementById("btnLuu").innerText = "Thêm môn học";
    document.getElementById("btnHuy").style.display = "none";
}
async function xoaMonHoc(id) {
    if (confirm("Bạn có chắc muốn xóa môn học này không") == false) {
        return;
    }
    await fetch(API_URL + "/monhoc/" + id, {
        method: "DELETE"
    });
    hienThongBao("Đã xóa môn học", "green");
    if (idDangSua == id) {
        huySua();
    }
    layDanhSach();
}
function hienThongBao(noiDung, mau) {
    let p = document.getElementById("thongBao");
    p.innerText = noiDung;
    p.style.color = mau;
}
