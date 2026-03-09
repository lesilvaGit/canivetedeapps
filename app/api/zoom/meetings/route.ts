import { NextResponse } from "next/server";

const ACCOUNT_ID = process.env.ZOOM_ACCOUNT_ID;
const CLIENT_ID = process.env.ZOOM_CLIENT_ID;
const CLIENT_SECRET = process.env.ZOOM_CLIENT_SECRET;

async function getAccessToken() {
  if (!ACCOUNT_ID || !CLIENT_ID || !CLIENT_SECRET) {
    throw new Error("Credenciais Zoom não configuradas");
  }

  const basic = Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString("base64");
  const url = `https://zoom.us/oauth/token?grant_type=account_credentials&account_id=${encodeURIComponent(
    ACCOUNT_ID
  )}`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`
    }
  });

  const data = await response.json();
  if (!response.ok || !data?.access_token) {
    throw new Error(data?.reason || data?.message || "Falha ao gerar token Zoom");
  }

  return data.access_token as string;
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();

    const token = await getAccessToken();

    const meetingBody = {
      topic: payload?.topic || "Reunião SINDSCOPE",
      type: 2,
      start_time: payload?.startTime,
      duration: Number(payload?.duration ?? 60),
      timezone: "America/Sao_Paulo",
      settings: {
        host_video: Boolean(payload?.hostVideo ?? true),
        participant_video: Boolean(payload?.participantVideo ?? false),
        join_before_host: Boolean(payload?.joinBeforeHost ?? false),
        mute_upon_entry: Boolean(payload?.muteUponEntry ?? true),
        waiting_room: Boolean(payload?.waitingRoom ?? false)
      }
    };

    const response = await fetch("https://api.zoom.us/v2/users/me/meetings", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(meetingBody)
    });

    const data = await response.json();
    if (!response.ok) {
      return NextResponse.json(
        { ok: false, error: data?.message ?? `Erro Zoom (${response.status})` },
        { status: response.status }
      );
    }

    return NextResponse.json({ ok: true, data });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Erro desconhecido" },
      { status: 500 }
    );
  }
}
