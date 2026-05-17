'use client';
import { useEffect, useRef } from 'react';
import * as d3 from 'd3';

export default function D3Map({ data, loading }) {
  const svgRef = useRef();

  useEffect(() => {
    if (!data?.countries?.length || !svgRef.current) return;

    const width = svgRef.current.clientWidth || 500;
    const height = 300;

    d3.select(svgRef.current).selectAll('*').remove();

    const svg = d3
      .select(svgRef.current)
      .attr('width', '100%')
      .attr('height', height)
      .attr('viewBox', [0, 0, width, height]);

    const packData = {
      name: 'root',
      children: data.countries.map((c) => ({
        name: c._id,
        value: Math.sqrt(c.count),
        actualValue: c.count,
        intensity: c.avgIntensity,
      })),
    };

    const root = d3
      .hierarchy(packData)
      .sum((d) => d.value)
      .sort((a, b) => b.value - a.value);

    const nodes = d3.pack().size([width, height]).padding(4)(root).leaves();

    const maxIntensity = d3.max(nodes, (d) => d.data.intensity) || 10;
    const colorScale = d3.scaleSequential(d3.interpolateBlues).domain([0, maxIntensity]);

    const tooltip = d3
      .select('body')
      .append('div')
      .attr('class', 'd3-tooltip')
      .style('opacity', 0)
      .style('position', 'absolute')
      .style('pointer-events', 'none')
      .style('z-index', '100');

    const node = svg
      .selectAll('g')
      .data(nodes)
      .join('g')
      .attr('transform', (d) => `translate(${d.x},${d.y})`);

    node
      .append('circle')
      .attr('r', (d) => d.r)
      .attr('fill', (d) => colorScale(d.data.intensity))
      .attr('stroke', 'var(--border-default)')
      .attr('stroke-width', 1)
      .on('mouseover', (event, d) => {
        d3.select(event.currentTarget).attr('stroke', 'var(--accent)').attr('stroke-width', 2);

        tooltip
          .style('opacity', 1)
          .html(
            `<div style="font-weight:600;margin-bottom:6px;color:var(--text-primary)">${d.data.name}</div>` +
              `<div style="display:flex;justify-content:space-between;gap:16px;margin-bottom:2px">` +
              `<span style="color:var(--text-secondary)">Records</span>` +
              `<span style="font-weight:600;color:var(--text-primary)">${d.data.actualValue}</span>` +
              `</div>` +
              `<div style="display:flex;justify-content:space-between;gap:16px">` +
              `<span style="color:var(--text-secondary)">Avg intensity</span>` +
              `<span style="font-weight:600;color:var(--text-primary)">${d.data.intensity.toFixed(1)}</span>` +
              `</div>`
          )
          .style('left', `${event.pageX + 12}px`)
          .style('top', `${event.pageY - 28}px`);
      })
      .on('mousemove', (event) => {
        tooltip
          .style('left', `${event.pageX + 12}px`)
          .style('top', `${event.pageY - 28}px`);
      })
      .on('mouseout', (event) => {
        d3.select(event.currentTarget).attr('stroke', 'var(--border-default)').attr('stroke-width', 1);
        tooltip.style('opacity', 0);
      });

    node
      .append('text')
      .attr('clip-path', (d) => `circle(${d.r})`)
      .selectAll('tspan')
      .data((d) => {
        if (d.r < 28) return [];
        return d.data.name.split(/(?=[A-Z][a-z])|\s+/g);
      })
      .join('tspan')
      .attr('x', 0)
      .attr('y', (d, i, elements) => `${i - elements.length / 2 + 0.8}em`)
      .text((d) => d)
      .attr('text-anchor', 'middle')
      .attr('font-size', (d) => `${Math.min(11, d.r / 3)}px`)
      .attr('font-weight', '500')
      .attr('fill', 'var(--text-primary)')
      .style('pointer-events', 'none');

    return () => {
      d3.select('.d3-tooltip').remove();
    };
  }, [data]);

  if (loading || !data?.countries) {
    return <div className="skeleton" style={{ height: '100%', minHeight: 280 }} />;
  }

  return (
    <div style={{ width: '100%', height: '100%', minHeight: 280 }}>
      <svg ref={svgRef} role="img" aria-label="Geographic intensity map" />
    </div>
  );
}
