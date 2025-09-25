import { z } from "zod";

export const registerSchema = z.object({
  namaLengkap: z
    .string()
    .min(3, "Nama Minimal 3 Karakter")
    .nonempty("Nama tidak boleh kosong"),
  email: z
    .string()
    .email("Email tidak valid")
    .nonempty("Email tidak boleh kosong"),
  password: z
    .string()
    .min(8, "Password Minimal 8 Karakter")
    .nonempty("Password tidak boleh Kosong"),
  username: z
    .string()
    .regex(/^[a-zA-Z0-9]+$/, "Username hanya boleh huruf/angka")
    .nonempty("Username tidak boleh kosong"),
  noTelepon: z
    .string()
    .min(10, "Nomor Telepon Tidak Valid")
    .max(14, "Nomor Telepon maksmimal 13 Digit")
    .regex(/^[0-9]+$/, "Nomor telepon hanya boleh angka"),
  tanggalLahir: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), {
      message: "Format tanggal lahir tidak valid (YYYY-MM-DD)",
    })
    .refine((val) => new Date(val) <= new Date(), {
      message: "Tanggal lahir tidak boleh di masa depan",
    }),
  kota: z
    .string()
    .min(2, "Nama kota minimal 2 huruf")
    .regex(/^[A-Za-z\s]+$/, "Nama kota hanya boleh huruf dan spasi"),
  alasanBergabung: z
    .string()
    .min(5, "Alasan bergabung minimal 5 karakter")
    .nonempty("Alasan bergabung tidak boleh kosong"),

  mediaSosial: z.string().nonempty("Media Sosial Tidak Boleh Kosong"),

  fotoSim: z.string().optional(),
});
