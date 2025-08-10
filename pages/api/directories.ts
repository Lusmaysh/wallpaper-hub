import fs from "fs";
import path from "path";
import { NextApiRequest, NextApiResponse } from "next";

const filePath = path.join(process.cwd(), "public", "directories.json");

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    const data = fs.readFileSync(filePath, "utf-8");
    return res.status(200).json(JSON.parse(data));
  }

  if (req.method === "POST") {
    const body = req.body;
    const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    const newItem = {
      id: Date.now(),
      ...body
    };
    data.push(newItem);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    return res.status(201).json(newItem);
  }

  if (req.method === "DELETE") {
    const { id } = req.query;
    let data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    data = data.filter((item: any) => item.id !== Number(id));
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    return res.status(200).json({ message: "Deleted" });
  }

  res.status(405).json({ message: "Method not allowed" });
}
