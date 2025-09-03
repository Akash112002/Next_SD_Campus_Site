"use client";
import React, { useEffect, useState } from "react";
import { z } from "zod";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "../ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import useFetch from "@/hooks/use-fetch";
import { createCta } from "@/actions/home";
import { toast as Toast } from "react-toastify";
import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";

const formSchema = z.object({
  username: z.string().min(2, {
    // message: "Name must be at least 2 characters.",
  }),
  course: z.string({
    required_error: "Please select a course.",
  }),
  mobileNumber: z
    .string({ required_error: "Mobile Number is Required." })
    .min(10, {
      message: "Mobile number must be 10 digits.",
    })
    .max(10, {
      message: "Mobile number must be 10 digits.",
    })
    .regex(/^[6-9]\d{9}$/, {
      message: "Please enter a valid Indian mobile number.",
    }),
});

function QueryForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      course: "",
      mobileNumber: "",
    },
  });

  const { loading, data: queryFormResponse, fn: fnSubmitQueryForm } = useFetch(createCta);
  const [success, setSuccess] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [countdown, setCountdown] = useState(10);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const Payload = {
      fullName: values.username,
      phoneNumber: values.mobileNumber,
      msg: "Demo booking request",
      utm_campaign: "direct_search",
      standard: "",
      utm_source: "https://www.sdcampus.com",
      utm_medium: "direct_search",
    };
    await fnSubmitQueryForm(Payload);
  }

  useEffect(() => {
    if (queryFormResponse?.msg) {
      Toast.dismiss();
      Toast(queryFormResponse?.msg);
      setSuccess(true);
      setShowConfetti(true);
      setCountdown(10);

      // stop confetti after 5 seconds
      setTimeout(() => setShowConfetti(false), 5000);
    }
  }, [queryFormResponse]);

  // countdown + auto reset
  useEffect(() => {
    if (success && countdown > 0) {
      const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
      return () => clearTimeout(timer);
    } else if (success && countdown === 0) {
      setSuccess(false); // auto-redirect back to form
    }
  }, [success, countdown]);

  if (success) {
    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative w-full max-w-md mx-auto flex flex-col items-center justify-center text-center bg-white shadow-lg rounded-2xl p-8 space-y-4"
      >
        {showConfetti && <Confetti recycle={false} numberOfPieces={300} />}

        <motion.div
          initial={{ rotate: -20, scale: 0 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 120, damping: 12 }}
        >
          <CheckCircle className="w-16 h-16 text-green-500" />
        </motion.div>

        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-3xl font-bold text-gray-800"
        >
          Demo Booked!
        </motion.h2>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-600"
        >
          🎉 Thank you for booking a demo. Our team will contact you shortly.
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="space-y-2"
        >
          <Button
            onClick={() => setSuccess(false)}
            className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2 rounded-md shadow-md"
          >
            Book Another Demo
          </Button>

          <p className="text-sm text-gray-500">
            Redirecting in {countdown}s...
          </p>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-6 w-full max-w-md mx-auto p-1 rounded-lg"
      >
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  {...field}
                  placeholder="Name"
                  className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-500"
                />
              </FormControl>
              <FormMessage className="text-red-600 mt-1" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="course"
          render={({ field }) => (
            <FormItem>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full rounded-md border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-500">
                    <SelectValue placeholder="Select a Course" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="max-w-full w-auto min-w-full z-50">
                  <SelectItem value="Sainik-6">
                    Sainik School - Class 6
                  </SelectItem>
                  <SelectItem value="Sainik-9">
                    Sainik School - Class 9
                  </SelectItem>
                  <SelectItem value="JNV-6">
                    JNV School - Class 6
                  </SelectItem>
                  <SelectItem value="JNV-9">
                    JNV School - Class 9
                  </SelectItem>
                  <SelectItem value="tuition-9">
                    Tuition - Class 9
                  </SelectItem>
                  <SelectItem value="tuition-10">
                    Tuition - Class 10
                  </SelectItem>
                </SelectContent>
              </Select>
              <FormMessage className="text-red-600 mt-1" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="mobileNumber"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  {...field}
                  placeholder="Mobile No."
                  className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-500"
                  maxLength={10}
                  inputMode="tel"
                />
              </FormControl>
              <FormMessage className="text-red-600 mt-1" />
            </FormItem>
          )}
        />

        <motion.button
  type="submit"
  disabled={!!loading}
  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-md cursor-pointer"
  animate={{
    scale: [1, 1.05, 1],
    boxShadow: [
      "0 0 0px rgba(249,115,22,0.8)",
      "0 0 20px rgba(249,115,22,0.8)",
      "0 0 0px rgba(249,115,22,0.8)",
    ],
  }}
  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
>
  {loading ? "Booking..." : "BOOK A DEMO"}
</motion.button>
      </form>
    </Form>
  );
}

export default QueryForm;
