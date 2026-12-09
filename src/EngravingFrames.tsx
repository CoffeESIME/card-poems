import { engravingTemplates } from "./engravingTemplates";
import type { Design, TemplateId } from "./model";

const plates = new Map<TemplateId, (typeof engravingTemplates)[number]>(
  engravingTemplates.map((plate) => [plate.id, plate]),
);

export function engravingFrames(d: Design, w: number, h: number) {
  const plate = plates.get(d.template);
  if (!plate) return null;
  const m = d.margin + 12;
  const span = w - 2 * m;
  const { detail, ornament } = d.palette;
  const { treatment } = plate;
  const scale = 0.85 + 0.16 * d.patternScale;
  const ticks = Math.max(2, Math.round(7 * d.density));
  const upper = d.decoration !== "bottom";
  const lower = d.decoration !== "top";
  // Give each plate one principal illustration. The facing edge carries its printer's mark.
  const sceneAtTop = !lower || (upper && treatment === "vignette");
  const sceneY = sceneAtTop ? m + 88 : h - m - 88;
  const sceneX = treatment === "folio" ? m + span * 0.27 : w / 2;
  const sceneScale = scale * (treatment === "panorama" ? 1.9 : 1.65);
  const frame =
    treatment === "panorama" ? (
      <path
        d={`M${m} ${m + 45}v-45h${span}v45 M${m} ${h - m - 45}v45h${span}v-45`}
      />
    ) : treatment === "folio" ? (
      <path
        d={`M${m + 14} ${m}v${h - 2 * m} M${m + 21} ${m}h${span - 21} M${m + 21} ${h - m}h${span - 21}`}
      />
    ) : (
      <path
        d={`M${m} ${m + 110}v-78q0 -32 32 -32h${span * 0.22} M${w - m} ${m + 110}v-78q0 -32 -32 -32h-${span * 0.22} M${m} ${h - m - 90}v65q0 25 25 25h${span - 50}q25 0 25 -25v-65`}
      />
    );
  const pattern = Array.from({ length: ticks }, (_, i) => {
    const y = m + ((i + 0.5) * (h / 2 - m)) / ticks;
    return (
      <g key={i} stroke={detail} strokeWidth={1.3 * d.thickness}>
        {upper && (
          <path d={plate.mark} transform={`translate(${m + 28} ${y})`} />
        )}
        {lower && (
          <path
            d={plate.mark}
            transform={`translate(${w - m - 28} ${h - y})`}
          />
        )}
      </g>
    );
  });
  return {
    frame,
    pattern,
    ornaments: (
      <>
        {treatment === "panorama" && (
          <g transform={`translate(${m} ${sceneY + 38}) scale(${span / 960} 1)`} fill={detail} stroke="none">
            <path
              d="M0 17Q130 -4 230 7T405 12Q305 23 210 17T0 22Z M563 19Q644 8 739 13T960 0V5Q849 28 744 21T563 19Z"
              opacity=".38"
            />
          </g>
        )}
        <g
          transform={`translate(${sceneX} ${sceneY}) scale(${sceneScale})`}
          strokeLinecap="round"
        >
          <path
            d={plate.silhouette}
            fill={ornament}
            strokeWidth={0.8 * d.thickness}
          />
          <path
            d={plate.detail}
            stroke={detail}
            strokeWidth={2 * d.thickness}
          />
        </g>
        {upper && lower && (
          <g
            transform={`translate(${w / 2} ${sceneAtTop ? h - m - 34 : m + 34})`}
          >
            <path d="M-90 0h67m46 0h67" opacity=".58" />
            <path d={plate.mark} stroke={detail} transform="scale(2)" />
          </g>
        )}
      </>
    ),
  };
}
