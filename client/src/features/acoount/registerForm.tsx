import { zodResolver } from "@hookform/resolvers/zod";
import { useAccount } from "../../lib/hooks/useAccount";
import { loginSchema, type LoginSchema } from "../../lib/schemas/loginSchema";
import { useForm } from "react-hook-form";
import { Box, Button, Paper, Typography } from "@mui/material";
import { LockOpen } from "@mui/icons-material";
import TextInput from "../../app/shared/components/TextInput";
import { registerSchema, type RegisterSchema } from "../../lib/schemas/registerSchema";

export default function RegisterForm() {
    const { registerUser } = useAccount();

    const { control, handleSubmit, formState: { isValid, isSubmitting } } = useForm<RegisterSchema>({
        mode: "onTouched",
        resolver: zodResolver(registerSchema)
    });

    const onSubmit = async (data: RegisterSchema) => {
        await registerUser.mutateAsync(data);
    }

        return (
            <Paper
                component="form"
                onSubmit={handleSubmit(onSubmit)}
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 3,
                    p: 3,
                    maxWidth: 'md',
                    mx: "auto",
                    borderRadius: 3,
                }}
            >

                <Box
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    gap={2}
                    color="secondary.main"
                >
                    <LockOpen fontSize="large" />
                    <Typography variant="h4">Register</Typography>
                </Box>

                <TextInput label="Email" control={control} name="email" />
                <TextInput label="Display Name" control={control} name="displayName" />
                <TextInput label="Password" type="password" control={control} name="password" />
                <Button
                    type="submit"
                    variant="contained"
                    disabled={!isValid || isSubmitting}
                    size="large"
                >
                    Sign In
                </Button>

                <Typography align="center">
                    Don't have an account?
                    <Typography
                        component={Link}
                        to="/register"
                        color="primary"
                        sx={{ textDecoration: "none", ml: 0.5 }}
                    >
                        Sign Up
                    </Typography>
                </Typography>
            </Paper>
        )
    }