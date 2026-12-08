import SendIcon from '@mui/icons-material/Send';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Snackbar from '@mui/material/Snackbar';
import TextField from '@mui/material/TextField';
import { type FormEvent, useState } from 'react';

import { sendContact } from '@/api/contactApi';
import { groups } from '@/data/groups';
import { useEdition } from '@/hooks/useEdition';

export default function ContactForm() {
  const { edition } = useEdition();
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const next: Record<string, string> = {};
    if (!data.name?.trim()) next.name = 'Vui lòng nhập họ tên';
    if (!/^(0|\+84)\d{8,10}$/.test((data.phone ?? '').replace(/\s/g, '')))
      next.phone = 'Số điện thoại chưa hợp lệ';
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    await sendContact({
      name: data.name,
      phone: data.phone,
      interest: data.interest,
      message: data.message,
    });
    setLoading(false);
    setDone(true);
    form.reset();
  };

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="border-line bg-paper space-y-4 rounded-3xl border p-6 shadow-xl md:p-8"
    >
      <h2 className="text-2xl font-black">Gửi yêu cầu tư vấn</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          name="name"
          label="Họ và tên"
          error={!!errors.name}
          helperText={errors.name}
          required
        />
        <TextField
          name="phone"
          label="Số điện thoại"
          error={!!errors.phone}
          helperText={errors.phone}
          required
        />
      </div>
      <TextField
        select
        name="interest"
        label="Bạn quan tâm"
        defaultValue={edition === 'piggy' ? 'heo-dat' : 'son-nuoc'}
      >
        {groups.map((g) => (
          <MenuItem key={g.id} value={g.id}>
            {g.name}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        name="message"
        label="Nội dung (loại sơn, số lượng, màu...)"
        multiline
        minRows={4}
      />
      <Button
        type="submit"
        variant="contained"
        size="large"
        disabled={loading}
        endIcon={<SendIcon />}
      >
        {loading ? 'Đang gửi...' : 'Gửi yêu cầu'}
      </Button>
      <Snackbar
        open={done}
        autoHideDuration={5000}
        onClose={() => setDone(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" variant="filled" onClose={() => setDone(false)}>
          Đã gửi! Chúng tôi sẽ liên hệ lại sớm nhất.
        </Alert>
      </Snackbar>
    </form>
  );
}
